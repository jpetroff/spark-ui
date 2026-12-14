import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { SignaturePad as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/signature-pad-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled SignaturePad. Subcomponents remain available as SignaturePad.Root, etc. */
export interface SignaturePadProps {
  /** Visible label. */
  label: Snippet
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `rotate` icon. */
  clearIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** paths/defaultPaths, onDraw, onDrawEnd, drawing options, disabled, readOnly and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Drawing surface props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Stroke layer props. */
    segment?: Omit<ComponentProps<typeof ComponentParts.Segment>, 'children'>
    /** Baseline props. */
    guide?: Omit<ComponentProps<typeof ComponentParts.Guide>, 'children'>
    /** Clear button props. */
    clearTrigger?: Omit<ComponentProps<typeof ComponentParts.ClearTrigger>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/signature-pad-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/signature-pad
 * @example
 * <SignaturePad>{#snippet label()}Sign here{/snippet}</SignaturePad>
 */
export const SignaturePad = Object.assign(AssembledComponent, ComponentParts)
