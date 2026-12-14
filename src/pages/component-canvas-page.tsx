import { useEffect } from 'react'
import { componentEntries } from '../component-registry.tsx'
import { DraggableCanvas } from '../draggable-canvas.tsx'

export type Density = 'sm' | 'md' | 'lg'

const titles: Record<Density, string> = {
  sm: 'All components · small density',
  md: 'All components · default density',
  lg: 'All components · large density',
}

/**
 * Density goes on <html>, not on a wrapper, so portaled content (dialogs, menus,
 * popovers, toasts) renders at the page's density too.
 */
function useRootDensity(density: Density) {
  useEffect(() => {
    const root = document.documentElement
    if (density === 'md') return
    root.dataset.sparkDensity = density
    return () => {
      delete root.dataset.sparkDensity
    }
  }, [density])
}

export function ComponentCanvasPage({ density }: { density: Density }) {
  useRootDensity(density)
  return (
    <DraggableCanvas
      title={titles[density]}
      storageKey={`components:${density}`}
      entries={componentEntries}
    />
  )
}
