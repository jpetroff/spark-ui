import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Collapsible as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/collapsible-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Collapsible. Subcomponents remain available as Collapsible.Root, etc. */
export interface CollapsibleProps {
  /** Trigger label. */
  trigger: Snippet
  /** Content revealed when open. */
  children?: Snippet
  /** Open/closed marker after the trigger label. Defaults to the Tabler `chevron-down` icon. */
  indicator?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, disabled and lazyMount/unmountOnExit. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Toggle button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Open-state marker props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children'>
    /** Collapsible region props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/collapsible-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/collapsible
 * @example
 * <Collapsible>{#snippet trigger()}Advanced options{/snippet}Retry failed jobs automatically.</Collapsible>
 */
export const Collapsible = Object.assign(AssembledComponent, ComponentParts)
