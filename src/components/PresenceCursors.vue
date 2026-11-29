<script setup lang="ts">
import { computed } from 'vue'
import type { PresencePeer } from '@/utils/presence'

/**
 * Overlay of remote collaborators' cursors (Miro/Figma-style). Each peer's
 * cursor is stored in **flow coordinates**, so we project it back to wrapper
 * pixels with the live Vue Flow viewport (`flowX * zoom + viewport.x`). The
 * cursor icon and name pill keep a constant screen size (we don't scale them
 * with zoom) and carry each user's colour — the owner is a black "owner" arrow.
 */
const props = defineProps<{
  peers: PresencePeer[]
  viewport: { x: number; y: number; zoom: number }
}>()

interface PlacedPeer {
  clientId: number
  name: string
  color: string
  left: number
  top: number
}

const placed = computed<PlacedPeer[]>(() =>
  props.peers
    .filter((p) => p.cursor)
    .map((p) => ({
      clientId: p.clientId,
      name: p.user.name,
      color: p.user.color,
      left: p.cursor!.x * props.viewport.zoom + props.viewport.x,
      top: p.cursor!.y * props.viewport.zoom + props.viewport.y,
    })),
)
</script>

<template>
  <div class="pointer-events-none absolute inset-0 z-30 overflow-hidden">
    <div
      v-for="peer in placed"
      :key="peer.clientId"
      class="presence-cursor absolute left-0 top-0"
      :style="{ transform: `translate(${peer.left}px, ${peer.top}px)` }"
    >
      <!-- Pointer arrow, tinted to the user's colour. -->
      <svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        aria-hidden="true"
        class="presence-arrow"
      >
        <path
          d="M2 2 L2 17 L6.2 13 L9 19.5 L11.7 18.3 L8.9 11.9 L14.5 11.9 Z"
          :fill="peer.color"
          stroke="white"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
      </svg>

      <!-- Name pill -->
      <span
        class="presence-name absolute left-[16px] top-[16px] whitespace-nowrap rounded-full px-2 text-xs font-semibold leading-none"
        :style="{ backgroundColor: peer.color }"
      >
        {{ peer.name }}
      </span>
    </div>
  </div>
</template>

<style scoped>
/* Cursor positions follow live Vue Flow coordinates without decorative motion. */
.presence-cursor {
  will-change: transform;
}
.presence-name {
  display: flex;
  height: 24px;
  align-items: center;
  color: #141935;
  box-shadow: none;
}
</style>
