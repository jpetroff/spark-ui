import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { PinInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/pin-input-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled PinInput. Subcomponents remain available as PinInput.Root, etc. */
export interface PinInputProps {
  /** Visible label for the whole code. */
  label: Snippet
  /** Number of single-character boxes. */
  length?: number
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onValueComplete, type, mask, otp, placeholder, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'count'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row of boxes. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by the boxes; each index comes from length. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children' | 'index'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/pin-input-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/pin-input
 * @example
 * <PinInput length={6}>{#snippet label()}Verification code{/snippet}</PinInput>
 */
export const PinInput = Object.assign(AssembledComponent, ComponentParts)
