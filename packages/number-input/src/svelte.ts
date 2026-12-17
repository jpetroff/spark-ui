import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { NumberInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/number-input-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled NumberInput. Subcomponents remain available as NumberInput.Root, etc. */
export interface NumberInputProps {
  /** Decrease button icon. Defaults to the Tabler `minus` icon. */
  decrementIcon?: Snippet
  /** Increase button icon. Defaults to the Tabler `plus` icon. */
  incrementIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, min, max, step, disabled, name and change callbacks. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Layout around the input and step buttons. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Input classes, placeholder, ref and events. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Decrease trigger props, merged into its icon-only Button (variant="outline"). */
    decrementTrigger?: Omit<
      ComponentProps<typeof ComponentParts.DecrementTrigger>,
      'children' | 'asChild'
    >
    /** Increase trigger props, merged into its icon-only Button (variant="outline"). */
    incrementTrigger?: Omit<
      ComponentProps<typeof ComponentParts.IncrementTrigger>,
      'children' | 'asChild'
    >
  }
}

/**
 * Editable markup lives in ./svelte/number-input-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/number-input
 * @example
 * <Field>{#snippet label()}Quantity{/snippet}<NumberInput parts={{ root: { defaultValue: "1", min: 0 } }} /></Field>
 */
export const NumberInput = Object.assign(AssembledComponent, ComponentParts)
