import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { AngleSlider as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/angle-slider-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled AngleSlider. Subcomponents remain available as AngleSlider.Root, etc. */
export interface AngleSliderProps {
  /** Visible label. */
  label: Snippet
  /** Angles, in degrees, that get a tick on the dial. */
  marks?: number[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (degrees), step, onValueChange, onValueChangeEnd, disabled, readOnly and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Dial props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Needle props. */
    thumb?: Omit<ComponentProps<typeof ComponentParts.Thumb>, 'children'>
    /** Tick ring props. */
    markerGroup?: Omit<ComponentProps<typeof ComponentParts.MarkerGroup>, 'children'>
    /** Props shared by ticks; each value comes from marks. */
    marker?: Omit<ComponentProps<typeof ComponentParts.Marker>, 'children' | 'value'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/angle-slider-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/angle-slider
 * @example
 * <AngleSlider parts={{ root: { defaultValue: 90 } }}>{#snippet label()}Rotation{/snippet}</AngleSlider>
 */
export const AngleSlider = Object.assign(AssembledComponent, ComponentParts)
