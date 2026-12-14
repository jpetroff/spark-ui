import { useEffect } from 'react'
import { componentEntries } from '../component-registry.tsx'
import { DraggableCanvas } from '../draggable-canvas.tsx'

export type Density = 'sm' | 'default' | 'lg'

const titles: Record<Density, string> = {
  sm: 'All components · small density',
  default: 'All components · default density',
  lg: 'All components · large density',
}

/**
 * Density goes on <html>, not on a wrapper, so portaled content (dialogs, menus,
 * popovers, toasts) renders at the page's density too.
 */
function useRootDensity(density: Density) {
  useEffect(() => {
    const root = document.documentElement
    if (density === 'default') return
    root.dataset.density = density
    return () => {
      delete root.dataset.density
    }
  }, [density])
}

export function ComponentCanvasPage({ density }: { density: Density }) {
  useRootDensity(density)
  return (
    <DraggableCanvas
      title={titles[density]}
      // Keeps the key from before the md → default rename, so saved positions survive.
      storageKey={`components:${density === 'default' ? 'md' : density}`}
      entries={componentEntries}
    />
  )
}
