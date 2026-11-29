<script setup lang="ts">
import { onMounted, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import NotificationBell from '@/components/NotificationBell.vue'
import AuthMenu from '@/components/AuthMenu.vue'
import { useAuthStore } from '@/stores/auth'
import { useProjectsStore } from '@/stores/projects'
import { useDarkMode } from '@/composables/useDarkMode'
import { useSeo } from '@/composables/useSeo'
import { useAppFonts } from '@/composables/useAppFonts'
import type { Project, ProjectVisibility } from '@/types/project'
import type { InviteRole } from '@/utils/projectsApi'

useSeo({ title: 'Your projects | SRVJ', path: '/projects', noindex: true })
useAppFonts()

const router = useRouter()
const auth = useAuthStore()
const projects = useProjectsStore()
const { isAuthenticated } = storeToRefs(auth)
const { projects: list, loading, error, search, pagination, currentPage, hasPreviousPage } = storeToRefs(projects)
const { init: initDarkMode, setForcedTheme } = useDarkMode()
const searchInput = ref('')
const dialogMode = ref<'edit' | 'invite' | 'delete' | null>(null)
const selectedProject = ref<Project | null>(null)
const openActionsFor = ref<string | null>(null)
const formBusy = ref(false)
const successMessage = ref('')
const dialogError = ref('')
const projectForm = reactive({ title: '', description: '', visibility: 'PRIVATE' as ProjectVisibility })
const inviteForm = reactive({ email: '', role: 'EDITOR' as InviteRole })
let searchTimer: ReturnType<typeof setTimeout> | undefined

const visibilityLabel: Record<ProjectVisibility, string> = {
  PRIVATE: 'Private', PUBLIC: 'Shared', UNLISTED: 'Shared',
}
const visibilityIcon: Record<ProjectVisibility, string> = {
  PRIVATE: 'i-mdi-lock-outline', PUBLIC: 'i-mdi-account-multiple-outline', UNLISTED: 'i-mdi-account-multiple-outline',
}

onMounted(async () => {
  document.addEventListener('click', closeProjectActionsOnOutsideClick)
  initDarkMode()
  setForcedTheme('dark')
  await auth.init()
  if (isAuthenticated.value) await projects.fetchProjects()
})
onBeforeUnmount(() => {
  document.removeEventListener('click', closeProjectActionsOnOutsideClick)
  setForcedTheme(null)
  if (searchTimer) clearTimeout(searchTimer)
})
watch(isAuthenticated, (signedIn) => { if (signedIn) void projects.fetchProjects() })
watch(searchInput, (value) => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => { void projects.setSearch(value) }, 350)
})

async function createAndOpen() {
  if (loading.value) return
  const project = await projects.createProject({ title: 'Untitled', description: '', visibility: 'PRIVATE' })
  if (project) openProject(project)
}
function openProject(project: Project) {
  const diagramId = project.diagram?.site_id
  if (diagramId) router.push({ name: 'editor', params: { diagramId } })
}
function formatDate(value?: string) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString()
}
function openProjectDialog(project: Project, mode: 'edit' | 'invite' | 'delete') {
  openActionsFor.value = null
  selectedProject.value = project
  dialogMode.value = mode
  successMessage.value = ''
  dialogError.value = ''
  if (mode === 'edit') {
    projectForm.title = project.title
    projectForm.description = project.description ?? ''
    projectForm.visibility = project.visibility
  } else if (mode === 'invite') {
    inviteForm.email = ''
    inviteForm.role = 'EDITOR'
  }
}
function toggleProjectActions(projectId: string) {
  openActionsFor.value = openActionsFor.value === projectId ? null : projectId
}
function closeProjectActionsOnOutsideClick(event: MouseEvent) {
  if (!(event.target instanceof Element) || !event.target.closest('.project-card-menu')) {
    openActionsFor.value = null
  }
}
function closeProjectDialog() {
  if (!formBusy.value) dialogMode.value = null
}
async function saveProject() {
  const project = selectedProject.value
  if (!project || formBusy.value) return
  formBusy.value = true
  const saved = await projects.updateProject(project.site_id, {
    title: projectForm.title.trim(),
    description: projectForm.description.trim(),
    visibility: projectForm.visibility,
  })
  formBusy.value = false
  if (saved) dialogMode.value = null
  else dialogError.value = projects.error ?? 'Could not save project.'
}
async function sendProjectInvite() {
  const project = selectedProject.value
  if (!project || formBusy.value) return
  formBusy.value = true
  const sent = await projects.inviteToProject(project.site_id, inviteForm.email.trim(), inviteForm.role)
  formBusy.value = false
  if (sent) {
    successMessage.value = `Invitation sent to ${inviteForm.email.trim()}.`
    dialogMode.value = null
  } else dialogError.value = projects.error ?? 'Could not send invitation.'
}
async function confirmDeleteProject() {
  const project = selectedProject.value
  if (!project || formBusy.value) return
  formBusy.value = true
  const deleted = await projects.deleteProject(project.site_id)
  formBusy.value = false
  if (deleted) dialogMode.value = null
  else dialogError.value = projects.error ?? 'Could not delete project.'
}
</script>

<template>
  <div class="projects-page app-dotted">
    <header class="projects-header">
      <RouterLink to="/" class="srvj-brand" aria-label="SRVJ home">
        <img class="srvj-mark" src="/favicon.png" alt="SRVJ" width="44" height="44" />
      </RouterLink>
      <div class="projects-header-actions">
        <NotificationBell />
        <AuthMenu />
      </div>
    </header>

    <main class="projects-content">
      <div class="projects-title-row">
        <div>
          <h1>Your projects</h1>
          <p>Organise your diagrams into projects.</p>
        </div>
        <button type="button" class="primary-action" :disabled="loading" @click="createAndOpen">
          <span class="i-mdi-plus" aria-hidden="true" /> New project
        </button>
      </div>

      <label class="projects-search">
        <span class="i-mdi-magnify" aria-hidden="true" />
        <input v-model="searchInput" type="search" placeholder="Search projects" aria-label="Search projects" />
      </label>

      <p v-if="error && !dialogMode" class="projects-error" role="alert">{{ error }}</p>
      <p v-if="successMessage" class="projects-success" role="status">{{ successMessage }}</p>
      <div v-if="loading && list.length === 0" class="projects-empty">Loading projects…</div>
      <div v-else-if="list.length === 0" class="projects-empty">
        {{ search ? `No projects match “${search}”.` : 'No projects yet.' }}
      </div>
      <ul v-else class="projects-grid">
        <li v-for="(project, index) in list" :key="project.id" class="project-card" :class="[{ 'project-card-menu-open': openActionsFor === project.site_id }, `project-card-hover-${index % 3}`]">
          <button type="button" class="project-card-open" :aria-label="`Open ${project.title}`" @click="openProject(project)">
            <span class="project-folder" :class="`tint-${index % 3}`"><span class="i-mdi-folder-outline" aria-hidden="true" /></span>
            <span class="project-name">{{ project.title }}</span>
            <span class="project-description">{{ project.description || 'No description yet' }}</span>
            <span class="project-meta">
              <span class="visibility-badge" :class="`tint-${index % 3}`"><span :class="visibilityIcon[project.visibility]" aria-hidden="true"/>{{ visibilityLabel[project.visibility] }}</span>
              <span v-if="project.updatedAt">{{ formatDate(project.updatedAt) }}</span>
            </span>
          </button>
          <div class="project-card-menu" @click.stop>
            <button type="button" class="project-menu-trigger" :aria-label="`${project.title} actions`" aria-haspopup="true" :aria-expanded="openActionsFor === project.site_id" @click="toggleProjectActions(project.site_id)"><span class="i-mdi-dots-vertical" aria-hidden="true" /></button>
            <div v-if="openActionsFor === project.site_id" class="project-menu-popover" role="group" :aria-label="`${project.title} actions`">
              <button type="button" @click="openProjectDialog(project, 'edit')"><span class="i-mdi-pencil-outline" aria-hidden="true" />Edit</button>
              <button type="button" @click="openProjectDialog(project, 'invite')"><span class="i-mdi-account-plus-outline" aria-hidden="true" />Invite</button>
              <button type="button" class="delete-action" @click="openProjectDialog(project, 'delete')"><span class="i-mdi-trash-can-outline" aria-hidden="true" />Delete</button>
            </div>
          </div>
        </li>
      </ul>
      <nav v-if="pagination && pagination.totalPages > 1" class="projects-pagination" aria-label="Pagination">
        <button type="button" :disabled="!hasPreviousPage || loading" @click="projects.goToPreviousPage()">Previous</button>
        <span>Page {{ currentPage }} of {{ pagination.totalPages }}</span>
        <button type="button" :disabled="!pagination.nextCursor || loading" @click="projects.goToNextPage()">Next</button>
      </nav>
    </main>
    <footer class="projects-legal-footer" aria-label="Legal information">
      <RouterLink to="/privacy">Privacy policy</RouterLink>
      <RouterLink to="/terms">Terms of service</RouterLink>
    </footer>

    <div v-if="dialogMode && selectedProject" class="project-dialog-backdrop" @click.self="closeProjectDialog" @keydown.esc="closeProjectDialog">
      <section class="project-dialog" role="dialog" aria-modal="true" :aria-labelledby="'project-dialog-title'">
        <h2 id="project-dialog-title">{{ dialogMode === 'edit' ? 'Edit project' : dialogMode === 'invite' ? 'Invite to project' : 'Delete project?' }}</h2>
        <p v-if="dialogError" class="projects-error" role="alert">{{ dialogError }}</p>
        <p v-if="dialogMode === 'delete'" class="dialog-copy">“{{ selectedProject.title }}” and its diagram will be deleted. This cannot be undone.</p>
        <form v-if="dialogMode === 'edit'" class="project-form" @submit.prevent="saveProject">
          <label>Project name<input v-model="projectForm.title" required maxlength="120" /></label>
          <label>Description<textarea v-model="projectForm.description" rows="3" maxlength="500" /></label>
          <label>Visibility<select v-model="projectForm.visibility"><option value="PRIVATE">Private</option><option value="UNLISTED">Shared</option><option value="PUBLIC">Public</option></select></label>
          <div class="dialog-actions"><button type="button" :disabled="formBusy" @click="closeProjectDialog">Cancel</button><button class="dialog-primary" type="submit" :disabled="formBusy">{{ formBusy ? 'Saving…' : 'Save changes' }}</button></div>
        </form>
        <form v-else-if="dialogMode === 'invite'" class="project-form" @submit.prevent="sendProjectInvite">
          <label>Email address<input v-model="inviteForm.email" type="email" autocomplete="email" required placeholder="teammate@example.com" /></label>
          <label>Access<select v-model="inviteForm.role"><option value="EDITOR">Can edit</option><option value="VIEWER">Can view</option></select></label>
          <div class="dialog-actions"><button type="button" :disabled="formBusy" @click="closeProjectDialog">Cancel</button><button class="dialog-primary" type="submit" :disabled="formBusy">{{ formBusy ? 'Sending…' : 'Send invite' }}</button></div>
        </form>
        <div v-else class="dialog-actions"><button type="button" :disabled="formBusy" @click="closeProjectDialog">Cancel</button><button class="dialog-danger" type="button" :disabled="formBusy" @click="confirmDeleteProject">{{ formBusy ? 'Deleting…' : 'Delete project' }}</button></div>
      </section>
    </div>
  </div>
</template>
