'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Fragment } from 'react'
import { Splitter as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Splitter. Subcomponents remain available as Splitter.Root, etc. */
export interface SplitterProps {
  /**
   * Panels in order. `size` is the starting percentage; `minSize`/`maxSize` limit it. A resize
   * handle is placed between each pair.
   */
  panels: { id: string; content: ReactNode; size?: number; minSize?: number; maxSize?: number }[]
  /** Accessible name prefix of each resize handle. */
  resizeLabel?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** orientation, onResize, onResizeEnd and keyboardResizeBy. Panels and sizes come from panels. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'panels' | 'defaultSize'>
    /** Props shared by panels. */
    panel?: Omit<ComponentProps<typeof ComponentParts.Panel>, 'children' | 'id'>
    /** Props shared by resize handles. */
    resizeTrigger?: Omit<ComponentProps<typeof ComponentParts.ResizeTrigger>, 'children' | 'id'>
    /** Grip mark inside each handle. */
    resizeTriggerIndicator?: Omit<
      ComponentProps<typeof ComponentParts.ResizeTriggerIndicator>,
      'children'
    >
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/splitter
 * @example
 * <Splitter panels={[{ id: "nav", content: "Navigation", size: 30 }, { id: "main", content: "Editor", size: 70 }]} />
 */
export const Splitter = Object.assign(function Splitter({
  panels,
  resizeLabel = 'Resize panels',
  parts = {},
}: SplitterProps) {
  const config = panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize }))
  const defaultSize = panels.every((panel) => panel.size != null)
    ? panels.map((panel) => panel.size as number)
    : undefined
  return (
    <ComponentParts.Root {...parts.root} panels={config} defaultSize={defaultSize}>
      {panels.map((panel, index) => (
        <Fragment key={panel.id}>
          {index > 0 && (
            <ComponentParts.ResizeTrigger
              {...parts.resizeTrigger}
              id={`${panels[index - 1].id}:${panel.id}`}
              aria-label={resizeLabel}
            >
              <ComponentParts.ResizeTriggerIndicator {...parts.resizeTriggerIndicator} />
            </ComponentParts.ResizeTrigger>
          )}
          <ComponentParts.Panel {...parts.panel} id={panel.id}>
            {panel.content}
          </ComponentParts.Panel>
        </Fragment>
      ))}
    </ComponentParts.Root>
  )
}, ComponentParts)
