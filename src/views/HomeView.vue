<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useSeo } from '@/composables/useSeo'
import { useAppFonts } from '@/composables/useAppFonts'

useSeo({ title: 'SRVJ | Free Online Diagram Editor & Whiteboard', path: '/' })
useAppFonts()

interface Point {
  x: number
  y: number
}

interface Stroke {
  points: Point[]
}

const canvas = ref<HTMLCanvasElement | null>(null)
const hasDrawing = ref(false)
const strokes: Stroke[] = []
let context: CanvasRenderingContext2D | null = null
let activeStroke: Stroke | null = null
let activePointerId: number | null = null

function setupContext() {
  const element = canvas.value
  if (!element) return

  const rect = element.getBoundingClientRect()
  const ratio = window.devicePixelRatio || 1
  element.width = Math.round(rect.width * ratio)
  element.height = Math.round(rect.height * ratio)
  context = element.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  redraw()
}

function setStrokeStyle(target: CanvasRenderingContext2D) {
  target.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--text').trim()
  target.fillStyle = target.strokeStyle
  target.lineWidth = 3
  target.lineCap = 'round'
  target.lineJoin = 'round'
}

function drawStoredStroke(target: CanvasRenderingContext2D, stroke: Stroke) {
  const [first, ...rest] = stroke.points
  if (!first) return

  setStrokeStyle(target)
  if (rest.length === 0) {
    target.beginPath()
    target.arc(first.x, first.y, 1.5, 0, Math.PI * 2)
    target.fill()
    return
  }

  target.beginPath()
  target.moveTo(first.x, first.y)
  let previous = first
  for (const point of rest) {
    const midpoint = { x: (previous.x + point.x) / 2, y: (previous.y + point.y) / 2 }
    target.quadraticCurveTo(previous.x, previous.y, midpoint.x, midpoint.y)
    previous = point
  }
  target.lineTo(previous.x, previous.y)
  target.stroke()
}

function redraw() {
  if (!canvas.value || !context) return
  const ratio = window.devicePixelRatio || 1
  const rect = canvas.value.getBoundingClientRect()
  context.clearRect(0, 0, rect.width, rect.height)
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  for (const stroke of strokes) drawStoredStroke(context, stroke)
}

function pointerPosition(event: PointerEvent): Point {
  const rect = canvas.value!.getBoundingClientRect()
  return { x: event.clientX - rect.left, y: event.clientY - rect.top }
}

function drawLatestSegment(stroke: Stroke) {
  if (!context) return
  const points = stroke.points
  const current = points[points.length - 1]
  if (!current) return

  setStrokeStyle(context)
  if (points.length === 1) {
    context.beginPath()
    context.arc(current.x, current.y, 1.5, 0, Math.PI * 2)
    context.fill()
    return
  }

  const previous = points[points.length - 2]!
  const beforePrevious = points[points.length - 3]
  const start = beforePrevious
    ? { x: (beforePrevious.x + previous.x) / 2, y: (beforePrevious.y + previous.y) / 2 }
    : previous
  const end = { x: (previous.x + current.x) / 2, y: (previous.y + current.y) / 2 }
  context.beginPath()
  context.moveTo(start.x, start.y)
  context.quadraticCurveTo(previous.x, previous.y, end.x, end.y)
  context.stroke()
}

function finishLatestSegment(stroke: Stroke) {
  if (!context || stroke.points.length < 2) return
  const current = stroke.points[stroke.points.length - 1]!
  const previous = stroke.points[stroke.points.length - 2]!
  const midpoint = { x: (previous.x + current.x) / 2, y: (previous.y + current.y) / 2 }
  setStrokeStyle(context)
  context.beginPath()
  context.moveTo(midpoint.x, midpoint.y)
  context.lineTo(current.x, current.y)
  context.stroke()
}

function startStroke(event: PointerEvent) {
  const element = canvas.value
  if (!element || event.button !== 0 || !event.isPrimary) return

  event.preventDefault()
  element.setPointerCapture(event.pointerId)
  activePointerId = event.pointerId
  activeStroke = { points: [pointerPosition(event)] }
  strokes.push(activeStroke)
  hasDrawing.value = true
  drawLatestSegment(activeStroke)
}

function continueStroke(event: PointerEvent) {
  if (!activeStroke || event.pointerId !== activePointerId) return
  activeStroke.points.push(pointerPosition(event))
  drawLatestSegment(activeStroke)
}

function endStroke(event: PointerEvent) {
  if (!activeStroke || event.pointerId !== activePointerId) return
  const last = activeStroke.points[activeStroke.points.length - 1]
  const end = pointerPosition(event)
  if (!last || last.x !== end.x || last.y !== end.y) {
    activeStroke.points.push(end)
    drawLatestSegment(activeStroke)
  }
  finishLatestSegment(activeStroke)
  activeStroke = null
  activePointerId = null
}

function undo(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
    event.preventDefault()
    if (activePointerId !== null) {
      activeStroke = null
      activePointerId = null
    }
    strokes.pop()
    redraw()
  }
}

onMounted(() => {
  setupContext()
  window.addEventListener('resize', setupContext)
  window.addEventListener('keydown', undo)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', setupContext)
  window.removeEventListener('keydown', undo)
})
</script>

<template>
  <main class="home-board whiteboard-page">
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
      role="img"
      aria-label="Drawing surface"
      @pointerdown="startStroke"
      @pointermove="continueStroke"
      @pointerup="endStroke"
      @pointercancel="endStroke"
    />
    <p class="home-empty" :class="{ 'is-hidden': hasDrawing }" :aria-hidden="hasDrawing">Draw anything</p>
    <button type="button" class="home-pencil" aria-label="Pencil" aria-pressed="true">
      <span class="i-mdi-pencil-outline" aria-hidden="true" />
    </button>
  </main>
</template>

<style scoped>
.whiteboard-page {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
}

.whiteboard-page > .srvj-brand {
  position: fixed;
  top: 24px;
  left: 24px;
  z-index: 2;
}

.whiteboard-page > .home-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.home-empty {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  color: var(--muted);
  font: 400 var(--fs-body)/var(--lh-body) var(--font-ui);
  pointer-events: none;
  opacity: 1;
  transition: opacity 150ms ease;
}

.home-empty.is-hidden { opacity: 0; }

.home-pencil {
  position: fixed;
  z-index: 2;
  left: 50%;
  bottom: 28px;
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  transform: translateX(-50%);
  border: 1px solid var(--line);
  border-radius: 12px;
  outline: 2px solid var(--lilac);
  outline-offset: 0;
  background: var(--panel);
  color: var(--lilac);
  cursor: pointer;
}

.home-pencil > span {
  font-size: 18px;
  stroke-width: 1.8;
}

@media (prefers-reduced-motion: reduce) {
  .home-empty { transition: none; }
}
</style>
