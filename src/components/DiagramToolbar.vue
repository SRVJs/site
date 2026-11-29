<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useDiagramStore } from '@/stores/diagram'
import { useDarkMode } from '@/composables/useDarkMode'
import { useDiagramPersistence } from '@/composables/useDiagramPersistence'
import { downloadDiagram, parseDiagram, readFileAsText } from '@/utils/exportImport'
import { createId } from '@/utils/id'
import ToolbarButton from './ToolbarButton.vue'
import AuthMenu from './AuthMenu.vue'
import { useDiagramSync } from '@/composables/useDiagramSync'

const store = useDiagramStore()
const { canUndo, canRedo, hasSelection, selectedCount, nodeCount, edgeCount } = storeToRefs(store)
const { isDark, toggle: toggleDark } = useDarkMode()

const fileInput = ref<HTMLInputElement | null>(null)
const actionsOpen = ref(false)
const route = useRoute()
const sync = useDiagramSync(() => {
  const id = route.params.diagramId
  return typeof id === 'string' ? id : null
})
const localPersistence = useDiagramPersistence()
const saved = ref(false)

async function saveNow() {
  if (route.params.diagramId) saved.value = await sync.save()
  else {
    localPersistence.save()
    saved.value = true
  }
  if (saved.value) window.setTimeout(() => (saved.value = false), 1800)
}

// Brief "Link copied" feedback on the Share button.
const shareCopied = ref(false)
let shareResetTimer: ReturnType<typeof setTimeout> | undefined

/**
 * Build a shareable link by ensuring the URL carries a `room=<uuid>` query.
 * Reuses an existing room when one is already present so the same canvas keeps
 * its id, persists it to the address bar, and copies the link to the clipboard.
 */
async function shareLink() {
  const url = new URL(window.location.href)
  if (!url.searchParams.get('room')) {
    url.searchParams.set('room', createId())
    window.history.replaceState(window.history.state, '', url.toString())
  }

  const link = url.toString()
  try {
    await navigator.clipboard.writeText(link)
    shareCopied.value = true
    clearTimeout(shareResetTimer)
    shareResetTimer = setTimeout(() => (shareCopied.value = false), 2000)
  } catch {
    window.prompt('Copy this share link:', link)
  }
}

function exportJson() {
  downloadDiagram(store.snapshot, `srvj-diagram-${Date.now()}.json`)
}

function triggerImport() {
  fileInput.value?.click()
}

async function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  try {
    const text = await readFileAsText(file)
    const snapshot = parseDiagram(text)
    store.loadSnapshot(snapshot)
  } catch (error) {
    window.alert(error instanceof Error ? error.message : 'Failed to import diagram.')
  } finally {
    input.value = ''
  }
}

function confirmReset() {
  if (store.nodeCount === 0 && store.edgeCount === 0) return
  if (window.confirm('Clear the entire canvas? This can be undone with Ctrl+Z.')) {
    store.reset()
  }
}
</script>

<template>
  <header class="editor-toolbar relative z-20 flex flex-wrap items-center gap-x-3 gap-y-2">
    <RouterLink
      to="/projects"
      class="editor-brand srvj-brand mr-1 flex shrink-0 items-center gap-2"
      aria-label="SRVJ projects"
    >
      <svg class="srvj-mark" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 7 13 12 21 21" fill="none" stroke="var(--muted)" stroke-width="2"/><circle cx="7" cy="7" r="4" fill="var(--amber)"/><circle cx="21" cy="21" r="4" fill="var(--teal)"/></svg>
      <span class="hidden sm:inline">SRVJ</span>
    </RouterLink>

    <button type="button" class="editor-overflow-toggle" aria-label="More editor actions" :aria-expanded="actionsOpen" @click="actionsOpen = !actionsOpen">
      <span class="i-mdi-dots-horizontal" aria-hidden="true" />
    </button>
    <div class="editor-actions flex flex-wrap items-center gap-2" :class="{ 'is-open': actionsOpen }">
      <span class="toolbar-divider hidden sm:block" />

      <ToolbarButton label="Undo" icon="i-ri-arrow-go-back-line" :disabled="!canUndo" @click="store.undo()" />
      <ToolbarButton label="Redo" icon="i-ri-arrow-go-forward-line" :disabled="!canRedo" @click="store.redo()" />

      <span class="hidden h-6 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

      <ToolbarButton
        :label="selectedCount > 1 ? `Delete (${selectedCount})` : 'Delete'"
        icon="i-mdi-trash-can-outline"
        variant="danger"
        :disabled="!hasSelection"
        @click="store.deleteSelected()"
      />

      <span class="hidden h-6 w-px bg-slate-200 dark:bg-slate-700 sm:block" />

      <ToolbarButton label="Download" icon="i-solar-download-minimalistic-linear" @click="exportJson" />
      <ToolbarButton label="Import" icon="i-solar-upload-minimalistic-linear" @click="triggerImport" />
      <ToolbarButton
        :label="shareCopied ? 'Copied!' : 'Share'"
        :icon="shareCopied ? 'i-mdi-check' : 'i-mdi-share-variant-outline'"
        @click="shareLink"
      />
      <ToolbarButton label="Clear canvas" icon="i-codicon-clear-all" variant="danger" @click="confirmReset" />
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="application/json,.json"
      class="hidden"
      @change="onFileSelected"
    />

    <div class="ml-auto flex flex-wrap items-center justify-end gap-2">
      <span class="editor-counts hidden items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 sm:flex">
        <span class="i-oui-node text-sm" aria-hidden="true" />
        {{ nodeCount }} nodes
        <span class="i-nonicons-git-merge-16 ml-1 text-sm" aria-hidden="true" />
        {{ edgeCount }} edges
      </span>

      <button type="button" class="editor-save" @click="saveNow">{{ saved ? 'Saved' : 'Save' }}</button>

      <button
        type="button"
        :aria-pressed="isDark"
        aria-label="Toggle dark mode"
        title="Toggle dark mode"
        class="inline-flex items-center rounded-md  bg-white px-2.5 py-1.5 text-base shadow-sm hover:bg-slate-100 dark:bg-[#202020] dark:hover:bg-slate-700"
        @click="toggleDark"
      >
        <span
          :class="isDark ? 'i-solar-moon-bold  text-white' : 'i-solar-sun-2-bold text-amber-500'"
          aria-hidden="true"
        />
      </button>

      <AuthMenu />
    </div>
  </header>
</template>
