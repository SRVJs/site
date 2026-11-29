<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useSeo } from '@/composables/useSeo'
import { useAppFonts } from '@/composables/useAppFonts'

useSeo({ title: 'SRVJ Free Whiteboard | Free Online Diagram Editor', path: '/free' })
useAppFonts()

const canvas = ref<HTMLCanvasElement | null>(null)
const hasDrawing = ref(false)
let context: CanvasRenderingContext2D | null = null
let drawing = false
let keyboardDrawing = false
let keyboardPosition = { x: 0, y: 0 }
let points: Array<{ x: number; y: number }> = []

function resize() {
  const element = canvas.value
  if (!element) return
  const ratio = window.devicePixelRatio || 1
  const rect = element.getBoundingClientRect()
  element.width = Math.round(rect.width * ratio)
  element.height = Math.round(rect.height * ratio)
  context = element.getContext('2d')
  context?.scale(ratio, ratio)
}

function position(event: PointerEvent) {
  const rect = canvas.value!.getBoundingClientRect()
  return { x: event.clientX - rect.left, y: event.clientY - rect.top }
}

function startStroke(event: PointerEvent) {
  if (!canvas.value || !context) return
  drawing = true
  canvas.value.setPointerCapture(event.pointerId)
  points = [position(event)]
  context.beginPath()
  context.moveTo(points[0].x, points[0].y)
  context.strokeStyle = '#F1F3FF'
  context.lineWidth = 3
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.beginPath()
  context.arc(points[0].x, points[0].y, 1.5, 0, Math.PI * 2)
  context.fillStyle = '#F1F3FF'
  context.fill()
  context.beginPath()
  context.moveTo(points[0].x, points[0].y)
  hasDrawing.value = true
}

function drawStroke(event: PointerEvent) {
  if (!drawing || !context) return
  const next = position(event)
  const previous = points[points.length - 1]
  points.push(next)
  const midpoint = { x: (previous.x + next.x) / 2, y: (previous.y + next.y) / 2 }
  context.quadraticCurveTo(previous.x, previous.y, midpoint.x, midpoint.y)
  context.stroke()
}

function endStroke(event: PointerEvent) {
  if (!drawing || !context) return
  const last = position(event)
  context.lineTo(last.x, last.y)
  context.stroke()
  context.closePath()
  drawing = false
  points = []
}

function drawWithKeyboard(event: KeyboardEvent) {
  if (!canvas.value || !context) return
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault()
    if (keyboardDrawing) {
      context.closePath()
      keyboardDrawing = false
      return
    }
    const rect = canvas.value.getBoundingClientRect()
    if (!keyboardPosition.x && !keyboardPosition.y) {
      keyboardPosition = { x: rect.width / 2, y: rect.height / 2 }
    }
    context.beginPath()
    context.moveTo(keyboardPosition.x, keyboardPosition.y)
    context.strokeStyle = '#F1F3FF'
    context.lineWidth = 3
    context.lineCap = 'round'
    context.lineJoin = 'round'
    keyboardDrawing = true
    hasDrawing.value = true
    return
  }
  const delta = event.shiftKey ? 20 : 8
  const moves: Record<string, [number, number]> = {
    ArrowUp: [0, -delta], ArrowDown: [0, delta], ArrowLeft: [-delta, 0], ArrowRight: [delta, 0],
  }
  const move = moves[event.key]
  if (!move) return
  event.preventDefault()
  keyboardPosition = { x: keyboardPosition.x + move[0], y: keyboardPosition.y + move[1] }
  if (keyboardDrawing) {
    context.lineTo(keyboardPosition.x, keyboardPosition.y)
    context.stroke()
  }
}

onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
})
onBeforeUnmount(() => window.removeEventListener('resize', resize))
</script>

<template>
  <main class="home-board" aria-label="SRVJ whiteboard">
    <h1 class="visually-hidden">SRVJ, a free online diagram editor and whiteboard</h1>
    <RouterLink to="/" class="srvj-brand" aria-label="SRVJ home">
      <svg class="srvj-mark" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M7 7 13 12 21 21" fill="none" stroke="var(--muted)" stroke-width="2" />
        <circle cx="7" cy="7" r="4" fill="var(--amber)" />
        <circle cx="21" cy="21" r="4" fill="var(--teal)" />
      </svg>
      <span>SRVJ</span>
    </RouterLink>
    <canvas
      ref="canvas"
      class="home-canvas"
      tabindex="0"
      aria-label="Drawing canvas. Draw with your pointer, touch, or pen. Use arrow keys to move and Space to draw."
      @pointerdown="startStroke"
      @pointermove="drawStroke"
      @pointerup="endStroke"
      @pointercancel="endStroke"
      @keydown="drawWithKeyboard"
    />
    <p v-if="!hasDrawing" class="home-empty">Draw anything</p>
    <button type="button" class="home-pencil" aria-label="Pencil" aria-pressed="true">
      <span class="i-mdi-pencil-outline" aria-hidden="true" />
    </button>
  </main>
</template>
