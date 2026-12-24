import {
  Component as ReactComponent,
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Button } from '@spark/button/react.tsx'
import type { ComponentEntry } from './component-registry.tsx'
import { icons } from './icons-tabler.tsx'

type Offset = { x: number; y: number }
type Offsets = Record<string, Offset>

const KEY_STEP = 8
const KEY_STEP_LARGE = 40
const keyDirections: Record<string, Offset> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
}

function readOffsets(key: string): Offsets {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '{}')
    return value && typeof value === 'object' ? (value as Offsets) : {}
  } catch {
    return {}
  }
}

/** Offsets from each block's place in the grid, kept in localStorage per canvas. */
export function useBlockOffsets(storageKey: string) {
  const key = `spark-canvas:${storageKey}`
  const [offsets, setOffsets] = useState<Offsets>(() => readOffsets(key))

  useEffect(() => {
    if (Object.keys(offsets).length) localStorage.setItem(key, JSON.stringify(offsets))
    else localStorage.removeItem(key)
  }, [key, offsets])

  const move = useCallback(
    (id: string, offset: Offset) => setOffsets((previous) => ({ ...previous, [id]: offset })),
    [],
  )
  const reset = useCallback(() => setOffsets({}), [])

  return { offsets, move, reset }
}

/** Keeps one broken example from taking the whole canvas down. */
class BlockErrorBoundary extends ReactComponent<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    return this.state.error ? (
      <p className="canvas-block-error">
        This example failed to render: {this.state.error.message}
      </p>
    ) : (
      this.props.children
    )
  }
}

type DraggableBlockProps = {
  entry: ComponentEntry
  offset: Offset | undefined
  zIndex: number | undefined
  hintId: string
  onMove: (id: string, offset: Offset) => void
  onRaise: (id: string) => void
}

const DraggableBlock = memo(function DraggableBlock({
  entry,
  offset,
  zIndex,
  hintId,
  onMove,
  onRaise,
}: DraggableBlockProps) {
  const blockRef = useRef<HTMLElement>(null)
  const drag = useRef<{
    pointerId: number
    startX: number
    startY: number
    origin: Offset
    current: Offset
  } | null>(null)
  const [dragging, setDragging] = useState(false)
  const { id, label, Component } = entry

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    // No text selection while dragging; focus the handle so arrow keys continue the move.
    event.preventDefault()
    event.currentTarget.focus()
    event.currentTarget.setPointerCapture(event.pointerId)
    const origin = offset ?? { x: 0, y: 0 }
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin,
      current: origin,
    }
    setDragging(true)
    onRaise(id)
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const state = drag.current
    if (!state || state.pointerId !== event.pointerId) return
    state.current = {
      x: state.origin.x + event.clientX - state.startX,
      y: state.origin.y + event.clientY - state.startY,
    }
    // Write the style directly: no React render per frame across every live example.
    blockRef.current!.style.translate = `${state.current.x}px ${state.current.y}px`
  }

  function endDrag() {
    const state = drag.current
    if (!state) return
    drag.current = null
    setDragging(false)
    if (state.current.x !== state.origin.x || state.current.y !== state.origin.y) {
      onMove(id, state.current)
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const direction = keyDirections[event.key]
    if (!direction) return
    event.preventDefault()
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP
    const origin = offset ?? { x: 0, y: 0 }
    onRaise(id)
    onMove(id, { x: origin.x + direction.x * step, y: origin.y + direction.y * step })
  }

  return (
    <section
      ref={blockRef}
      className="canvas-block"
      aria-label={label}
      data-component={id}
      data-dragging={dragging || undefined}
      data-moved={offset ? '' : undefined}
      style={{
        translate: offset ? `${offset.x}px ${offset.y}px` : undefined,
        zIndex,
      }}
    >
      <header className="canvas-block-header">
        <button
          type="button"
          className="canvas-block-handle"
          aria-label={`Move ${label}`}
          aria-describedby={hintId}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onKeyDown={handleKeyDown}
        >
          {icons.grip}
          <span>{label}</span>
        </button>
      </header>
      <div className="canvas-block-body">
        <BlockErrorBoundary>
          <Component />
        </BlockErrorBoundary>
      </div>
    </section>
  )
})

type DraggableCanvasProps = {
  title: string
  /** localStorage key suffix; give each canvas its own, since block sizes differ. */
  storageKey: string
  entries: ComponentEntry[]
}

/**
 * Every entry as a floating block laid out in a grid. Drag a block by its handle (or
 * focus the handle and use the arrow keys); Reset returns every block to the grid.
 */
export function DraggableCanvas({ title, storageKey, entries }: DraggableCanvasProps) {
  const { offsets, move, reset } = useBlockOffsets(storageKey)
  const [layers, setLayers] = useState<Record<string, number>>({})
  const topLayer = useRef(0)
  const hintId = useId()

  const raise = useCallback((id: string) => {
    setLayers((previous) =>
      previous[id] === topLayer.current && topLayer.current > 0
        ? previous
        : { ...previous, [id]: ++topLayer.current },
    )
  }, [])

  function handleReset() {
    reset()
    setLayers({})
    topLayer.current = 0
  }

  const moved = Object.keys(offsets).length

  return (
    <main className="block-page" aria-label={title}>
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">{title}</h1>
          <p className="canvas-toolbar-meta">
            {entries.length} components · {moved ? `${moved} moved` : 'drag a block by its handle'}
          </p>
        </div>
        <Button
          icon={icons.reset}
          parts={{
            button: {
              variant: 'outline',
              size: 'sm',
              disabled: !moved,
              onClick: handleReset,
            },
          }}
        >
          Reset positions
        </Button>
      </div>
      <p id={hintId} hidden>
        Drag to move this block, or use the arrow keys. Hold Shift for larger steps.
      </p>
      <div className="block-canvas">
        {entries.map((entry) => (
          <DraggableBlock
            key={entry.id}
            entry={entry}
            offset={offsets[entry.id]}
            zIndex={layers[entry.id]}
            hintId={hintId}
            onMove={move}
            onRaise={raise}
          />
        ))}
      </div>
    </main>
  )
}
