import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Progress as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/progress-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Progress. Subcomponents remain available as Progress.Root, etc. */
export interface ProgressProps {
  /** Visible label naming what is in progress. */
  label: Snippet
  /** Bar or ring. */
  type?: 'linear' | 'circular'
  /** Shows the formatted value, such as "40%". */
  showValue?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (null is indeterminate), min, max, orientation and formatOptions. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
    /** Linear track props. */
    track?: Omit<ComponentProps<typeof ComponentParts.Track>, 'children'>
    /** Linear filled range props. */
    range?: Omit<ComponentProps<typeof ComponentParts.Range>, 'children'>
    /** Circular SVG props. */
    circle?: Omit<ComponentProps<typeof ComponentParts.Circle>, 'children'>
    /** Circular track props. */
    circleTrack?: Omit<ComponentProps<typeof ComponentParts.CircleTrack>, 'children'>
    /** Circular filled range props. */
    circleRange?: Omit<ComponentProps<typeof ComponentParts.CircleRange>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/progress-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/progress
 * @example
 * <Progress parts={{ root: { defaultValue: 40 } }}>{#snippet label()}Uploading{/snippet}</Progress>
 */
export const Progress = Object.assign(AssembledComponent, ComponentParts)
