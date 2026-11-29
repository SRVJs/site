<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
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

useSeo({ title: 'Your projects | SRVJ', path: '/projects', noindex: true })
useAppFonts()

const router = useRouter()
const auth = useAuthStore()
const projects = useProjectsStore()
const { isAuthenticated } = storeToRefs(auth)
const { projects: list, loading, error, search, pagination, currentPage, hasPreviousPage } = storeToRefs(projects)
const { init: initDarkMode, setForcedTheme } = useDarkMode()
const searchInput = ref('')
let searchTimer: ReturnType<typeof setTimeout> | undefined

const visibilityLabel: Record<ProjectVisibility, string> = {
  PRIVATE: 'Private', PUBLIC: 'Shared', UNLISTED: 'Shared',
}
const visibilityIcon: Record<ProjectVisibility, string> = {
  PRIVATE: 'i-mdi-lock-outline', PUBLIC: 'i-mdi-account-multiple-outline', UNLISTED: 'i-mdi-account-multiple-outline',
}

onMounted(async () => {
  initDarkMode()
  setForcedTheme('dark')
  await auth.init()
  if (isAuthenticated.value) await projects.fetchProjects()
})
onBeforeUnmount(() => {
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
</script>

<template>
  <div class="projects-page app-dotted">
    <header class="projects-header">
      <RouterLink to="/" class="srvj-brand" aria-label="SRVJ home">
        <svg class="srvj-mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 7 13 12 21 21" fill="none" stroke="var(--muted)" stroke-width="2"/><circle cx="7" cy="7" r="4" fill="var(--amber)"/><circle cx="21" cy="21" r="4" fill="var(--teal)"/></svg>
        <span>SRVJ</span>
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

      <p v-if="error" class="projects-error" role="alert">{{ error }}</p>
      <div v-if="loading && list.length === 0" class="projects-empty">Loading projects…</div>
      <div v-else-if="list.length === 0" class="projects-empty">
        {{ search ? `No projects match “${search}”.` : 'No projects yet.' }}
      </div>
      <ul v-else class="projects-grid">
        <li v-for="(project, index) in list" :key="project.id" class="project-card">
          <button type="button" class="project-card-open" :aria-label="`Open ${project.title}`" @click="openProject(project)">
            <span class="project-folder" :class="`tint-${index % 3}`"><span class="i-mdi-folder-outline" aria-hidden="true" /></span>
            <span class="project-name">{{ project.title }}</span>
            <span class="project-description">{{ project.description || 'No description yet' }}</span>
            <span class="project-meta">
              <span class="visibility-badge" :class="`tint-${index % 3}`"><span :class="visibilityIcon[project.visibility]" aria-hidden="true"/>{{ visibilityLabel[project.visibility] }}</span>
              <span v-if="project.updatedAt">{{ formatDate(project.updatedAt) }}</span>
            </span>
          </button>
        </li>
      </ul>
      <nav v-if="pagination && pagination.totalPages > 1" class="projects-pagination" aria-label="Pagination">
        <button type="button" :disabled="!hasPreviousPage || loading" @click="projects.goToPreviousPage()">Previous</button>
        <span>Page {{ currentPage }} of {{ pagination.totalPages }}</span>
        <button type="button" :disabled="!pagination.nextCursor || loading" @click="projects.goToNextPage()">Next</button>
      </nav>
    </main>
  </div>
</template>
