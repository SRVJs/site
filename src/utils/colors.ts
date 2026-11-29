import type { NodeColor } from '@/types/diagram'

/**
 * Concrete hex/rgba colours for the shape palette, used wherever we draw with a
 * real colour string instead of a Tailwind class — i.e. the rough.js hand-drawn
 * shapes and the perfect-freehand pen strokes. Mirrors the Tailwind classes in
 * `CustomNode`'s `colorStyles` (light + dark variants) so the two rendering
 * paths look identical.
 */
export interface ColorHexes {
  /** Stroke / border colour (also the pen ink colour). */
  stroke: string
  /** Solid fill colour for the shape body. */
  fill: string
  /** Solid Miro-style sticky fill. */
  sticky: string
}

const LIGHT: Record<NodeColor, ColorHexes> = {
  slate: { stroke: '#D5DBE8', fill: '#FFFFFF', sticky: '#FFFFFF' },
  blue: { stroke: '#6CC4FF', fill: '#6CC4FF', sticky: '#6CC4FF' },
  green: { stroke: '#3DD6C6', fill: '#3DD6C6', sticky: '#3DD6C6' },
  yellow: { stroke: '#FFC857', fill: '#FFC857', sticky: '#FFC857' },
  red: { stroke: '#FF7A6B', fill: '#FF7A6B', sticky: '#FF7A6B' },
  violet: { stroke: '#A78BFA', fill: '#A78BFA', sticky: '#A78BFA' },
}

const DARK: Record<NodeColor, ColorHexes> = {
  slate: { stroke: '#3A4380', fill: '#1D2450', sticky: '#1D2450' },
  blue: { stroke: '#6CC4FF', fill: '#6CC4FF', sticky: '#6CC4FF' },
  green: { stroke: '#3DD6C6', fill: '#3DD6C6', sticky: '#3DD6C6' },
  yellow: { stroke: '#FFC857', fill: '#FFC857', sticky: '#FFC857' },
  red: { stroke: '#FF7A6B', fill: '#FF7A6B', sticky: '#FF7A6B' },
  violet: { stroke: '#A78BFA', fill: '#A78BFA', sticky: '#A78BFA' },
}

/** Resolve the concrete colours for a palette colour in the current theme. */
export function nodeColors(color: NodeColor, dark: boolean): ColorHexes {
  return (dark ? DARK : LIGHT)[color]
}
