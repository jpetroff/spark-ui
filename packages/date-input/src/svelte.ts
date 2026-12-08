import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { DateInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/date-input-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled DateInput. Subcomponents remain available as DateInput.Root, etc. */
export interface DateInputProps {
  /** Visible label. */
  label: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (DateValue), granularity, min, max, locale, onValueChange, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Box around the segments. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Segment row props. */
    segmentGroup?: Omit<ComponentProps<typeof ComponentParts.SegmentGroup>, 'children'>
    /** Props shared by the day, month, year and literal segments. */
    segment?: Omit<ComponentProps<typeof ComponentParts.Segment>, 'children' | 'segment'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/date-input-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/date-input
 * @example
 * <DateInput>{#snippet label()}Birth date{/snippet}</DateInput>
 */
export const DateInput = Object.assign(AssembledComponent, ComponentParts)
