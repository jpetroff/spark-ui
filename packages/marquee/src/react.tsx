'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Marquee as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Marquee. Subcomponents remain available as Marquee.Root, etc. */
export interface MarqueeProps {
  /** Content that scrolls in a loop. Content repeats it as needed to fill the viewport. */
  items: ReactNode[]
  /** Fades the leading and trailing edges. */
  edges?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** side, speed, spacing, autoFill, pauseOnInteraction, loopCount, delay, reverse and paused. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Clipping viewport props. */
    viewport?: Omit<ComponentProps<typeof ComponentParts.Viewport>, 'children'>
    /** Content strip props, shared by its repeated copies. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Props shared by items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/marquee
 * @example
 * <Marquee items={["Fast", "Accessible", "Editable"]} parts={{ root: { autoFill: true } }} />
 */
export const Marquee = Object.assign(function Marquee({
  items,
  edges = true,
  parts = {},
}: MarqueeProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      {edges && <ComponentParts.Edge side="start" />}
      <ComponentParts.Viewport {...parts.viewport}>
        <ComponentParts.Content {...parts.content}>
          {items.map((item, index) => (
            <ComponentParts.Item {...parts.item} key={index}>
              {item}
            </ComponentParts.Item>
          ))}
        </ComponentParts.Content>
      </ComponentParts.Viewport>
      {edges && <ComponentParts.Edge side="end" />}
    </ComponentParts.Root>
  )
}, ComponentParts)
