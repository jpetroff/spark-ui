import './styles.css'

import type { ComponentProps } from 'svelte'
import { Editable as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/editable-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Editable. Subcomponents remain available as Editable.Root, etc. */
export interface EditableProps {
  /** Label of the Edit Button (variant="outline"), also its accessible name. */
  editLabel?: string
  /** Label of the Save Button (variant="default"), also its accessible name. */
  submitLabel?: string
  /** Label of the Cancel Button (variant="outline"), also its accessible name. */
  cancelLabel?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, placeholder, activationMode, submitMode, onValueCommit, disabled and maxLength. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Area that holds the preview and the input. */
    area?: Omit<ComponentProps<typeof ComponentParts.Area>, 'children'>
    /** Input props while editing. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Read-mode text props. */
    preview?: Omit<ComponentProps<typeof ComponentParts.Preview>, 'children'>
    /** Button row props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Edit trigger props, merged into its Button. */
    editTrigger?: Omit<ComponentProps<typeof ComponentParts.EditTrigger>, 'children' | 'asChild'>
    /** Save trigger props, merged into its Button. */
    submitTrigger?: Omit<
      ComponentProps<typeof ComponentParts.SubmitTrigger>,
      'children' | 'asChild'
    >
    /** Cancel trigger props, merged into its Button. */
    cancelTrigger?: Omit<
      ComponentProps<typeof ComponentParts.CancelTrigger>,
      'children' | 'asChild'
    >
  }
}

/**
 * Editable markup lives in ./svelte/editable-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/editable
 * @example
 * <Field>{#snippet label()}Project name{/snippet}<Editable parts={{ root: { defaultValue: "Spark" } }} /></Field>
 */
export const Editable = Object.assign(AssembledComponent, ComponentParts)
