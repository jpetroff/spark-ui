import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { RatingGroup as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/rating-group-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled RatingGroup. Subcomponents remain available as RatingGroup.Root, etc. */
export interface RatingGroupProps {
  /** Visible label for the rating. */
  label: Snippet
  /**
   * Content of each rating item, usually an icon element. Defaults to the Tabler `star-filled` icon.
   * It renders twice, a track layer and a fill layer the theme colors and clips for half values.
   */
  icon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** count, value/defaultValue, allowHalf, onValueChange, readOnly, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row of items. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by items; the index comes from the rating count. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'index'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/rating-group-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/rating-group
 * @example
 * <RatingGroup parts={{ root: { count: 5, defaultValue: 3 } }}>{#snippet label()}Rate this recipe{/snippet}</RatingGroup>
 */
export const RatingGroup = Object.assign(AssembledComponent, ComponentParts)
