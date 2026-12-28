import { getContext, setContext, type Snippet } from 'svelte'

export type Side = 'top' | 'right' | 'bottom' | 'left'

export interface Pin {
  /** CSS selector of the labelled element inside the preview. */
  target: string
  side: Side
  children: Snippet
}

const key = Symbol('pins')

/** <pin> draws nothing itself: it hands its label to the preview around it. */
export const setPinRegistry = (add: (pin: Pin) => () => void) => setContext(key, add)
export const getPinRegistry = () => getContext<((pin: Pin) => () => void) | undefined>(key)

export interface Placed {
  /** Where the dot sits, relative to the preview content. */
  x: number
  y: number
  /** Distance from the dot to the label. */
  length: number
}

export interface Room {
  top: number
  right: number
  bottom: number
  left: number
}

const gap = 28
const row = 30
const labelHeight = 26

/**
 * Places labels outside the content and every labelled part, which can be in a popup beyond the
 * content. Labels above or below that would overlap move one row further out, so neighbouring
 * parts can share a side. `overhang` is how far the parts reach past the content; `room` adds the
 * space for the labels.
 */
export function placePins(
  content: HTMLElement,
  pins: { target: string; side: Side; width: number }[],
): { placed: (Placed | undefined)[]; overhang: Room; room: Room } {
  const box = content.getBoundingClientRect()
  const placed: (Placed | undefined)[] = pins.map(() => undefined)
  const parts = pins.flatMap(({ target, side, width }, index) => {
    const part = content.querySelector(target)?.getBoundingClientRect()
    return part?.width ? [{ index, side, width, part }] : []
  })
  const outer = {
    top: Math.min(box.top, ...parts.map(({ part }) => part.top)),
    right: Math.max(box.right, ...parts.map(({ part }) => part.right)),
    bottom: Math.max(box.bottom, ...parts.map(({ part }) => part.bottom)),
    left: Math.min(box.left, ...parts.map(({ part }) => part.left)),
  }
  const overhang: Room = {
    top: box.top - outer.top,
    right: outer.right - box.right,
    bottom: outer.bottom - box.bottom,
    left: box.left - outer.left,
  }
  const room = { ...overhang }
  const need = (side: Side, distance: number) => (room[side] = Math.max(room[side], distance))

  const rows = { top: [] as number[], bottom: [] as number[] }
  const center = (part: DOMRect) => part.left + part.width / 2
  for (const { index, side, width, part } of parts.sort(
    (a, b) => center(a.part) - center(b.part),
  )) {
    const vertical = side === 'top' || side === 'bottom'
    const x = vertical ? center(part) : part[side]
    const y = vertical ? part[side] : part.top + part.height / 2
    let length = Math.abs(outer[side] - (vertical ? y : x)) + gap
    if (vertical) {
      const ends = rows[side]
      const level = ends.findIndex((end) => x - width / 2 > end + 12)
      const free = level < 0 ? ends.length : level
      ends[free] = x + width / 2
      length += free * row
      need(side, (side === 'top' ? box.top - y : y - box.bottom) + length + labelHeight)
      need('left', box.left - (x - width / 2))
      need('right', x + width / 2 - box.right)
    } else {
      need(side, (side === 'left' ? box.left - x : x - box.right) + length + width)
    }
    placed[index] = { x: x - box.left, y: y - box.top, length }
  }
  return { placed, overhang, room }
}
