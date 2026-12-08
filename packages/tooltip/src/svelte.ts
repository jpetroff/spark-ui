import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Tooltip as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tooltip-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Tooltip. Subcomponents remain available as Tooltip.Root, etc. */
export interface TooltipProps {
  /** Tooltip text. Keep it short and non-interactive. */
  content: Snippet
  /** Trigger content. The trigger renders a button; pass parts.trigger.asChild to use your own. */
  children: Snippet
  /** Renders the pointing arrow. */
  showArrow?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props; preserve functional positioning rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Arrow props. */
    arrow?: Omit<ComponentProps<typeof ComponentParts.Arrow>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/tooltip-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tooltip
 * @example
 * <Tooltip>{#snippet content()}Copy to clipboard{/snippet}Copy</Tooltip>
 */
export const Tooltip = Object.assign(AssembledComponent, ComponentParts)
