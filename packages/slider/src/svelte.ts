import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Slider as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/slider-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Slider. Subcomponents remain available as Slider.Root, etc. */
export interface SliderProps {
  /** Visible label. */
  label: Snippet
  /** Number of thumbs; 2 makes a range. Match the length of parts.root.defaultValue. */
  thumbs?: number
  /** Values that get a tick mark and a text label under the track. */
  marks?: { value: number; label?: string }[]
  /** Shows the formatted value beside the label. */
  showValue?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (arrays), min, max, step, minStepsBetweenThumbs, orientation, onValueChange and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
    /** Pointer area around the track. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Track props. */
    track?: Omit<ComponentProps<typeof ComponentParts.Track>, 'children'>
    /** Filled range props. */
    range?: Omit<ComponentProps<typeof ComponentParts.Range>, 'children'>
    /** Props shared by thumbs; each index comes from thumbs. */
    thumb?: Omit<ComponentProps<typeof ComponentParts.Thumb>, 'children' | 'index'>
    /** Tick row props. */
    markerGroup?: Omit<ComponentProps<typeof ComponentParts.MarkerGroup>, 'children'>
    /** Props shared by ticks; each value comes from marks. */
    marker?: Omit<ComponentProps<typeof ComponentParts.Marker>, 'children' | 'value'>
  }
}

/**
 * Editable markup lives in ./svelte/slider-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/slider
 * @example
 * <Slider parts={{ root: { defaultValue: [40] } }}>{#snippet label()}Volume{/snippet}</Slider>
 */
export const Slider = Object.assign(AssembledComponent, ComponentParts)
