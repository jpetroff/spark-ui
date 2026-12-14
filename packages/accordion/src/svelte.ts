import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Accordion as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/accordion-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Accordion. Subcomponents remain available as Accordion.Root, etc. */
export interface AccordionProps {
  /** Unique values, trigger labels and panel content. `icon` renders in the shared icon slot. */
  items: { value: string; label: string; content: Snippet; disabled?: boolean; icon?: Snippet }[]
  /** Open/closed marker beside each trigger label. Defaults to the Tabler `chevron-down` icon. */
  indicator?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, multiple, collapsible, onValueChange and orientation. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Heading button props. */
    itemTrigger?: Omit<ComponentProps<typeof ComponentParts.ItemTrigger>, 'children'>
    /** Open-state marker props. */
    itemIndicator?: Omit<ComponentProps<typeof ComponentParts.ItemIndicator>, 'children'>
    /** Collapsible panel props. */
    itemContent?: Omit<ComponentProps<typeof ComponentParts.ItemContent>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/accordion-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/accordion
 * @example
 * <Accordion items={[{ value: "shipping", label: "Shipping", content: shipping }]} />
 */
export const Accordion = Object.assign(AssembledComponent, ComponentParts)
