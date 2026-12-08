import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Marquee as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/marquee-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Marquee. Subcomponents remain available as Marquee.Root, etc. */
export interface MarqueeProps {
  /** Content that scrolls in a loop. Content repeats it as needed to fill the viewport. */
  items: Snippet[]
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
 * Editable markup lives in ./svelte/marquee-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/marquee
 * @example
 * <Marquee items={[fast, accessible]} />
 */
export const Marquee = Object.assign(AssembledComponent, ComponentParts)
