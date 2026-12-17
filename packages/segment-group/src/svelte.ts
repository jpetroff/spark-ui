import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { SegmentGroup as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/segment-group-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled SegmentGroup. Subcomponents remain available as SegmentGroup.Root, etc. */
export interface SegmentGroupProps {
  /**
   * Unique values with display labels and optional disabled states. `icon` renders in the shared
   * icon slot; `iconOnly` hides the label visually (it stays the option's accessible name and
   * tooltip) and makes the segment square.
   */
  items: { value: string; label: string; disabled?: boolean; icon?: Snippet; iconOnly?: boolean }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, onValueChange, disabled, name and orientation (horizontal by default). */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Visual selection control. */
    itemControl?: Omit<ComponentProps<typeof ComponentParts.ItemControl>, 'children'>
    /** Item text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Native inputs; preserve for form submission. */
    itemHiddenInput?: Omit<ComponentProps<typeof ComponentParts.ItemHiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/segment-group-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/segment-group
 * @example
 * <Fieldset>{#snippet legend()}View{/snippet}<SegmentGroup items={[{ value: "grid", label: "Grid" }]} /></Fieldset>
 */
export const SegmentGroup = Object.assign(AssembledComponent, ComponentParts)
