import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Editable as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/editable-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Editable. Subcomponents remain available as Editable.Root, etc. */
export interface EditableProps {
  /** Visible label. */
  label: Snippet
  /** Edit button text, also its accessible name. */
  editLabel?: string
  /** Save button text, also its accessible name. */
  submitLabel?: string
  /** Cancel button text, also its accessible name. */
  cancelLabel?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, placeholder, activationMode, submitMode, onValueCommit, disabled and maxLength. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Area that holds the preview and the input. */
    area?: Omit<ComponentProps<typeof ComponentParts.Area>, 'children'>
    /** Input props while editing. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Read-mode text props. */
    preview?: Omit<ComponentProps<typeof ComponentParts.Preview>, 'children'>
    /** Button row props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Edit button props. */
    editTrigger?: Omit<ComponentProps<typeof ComponentParts.EditTrigger>, 'children'>
    /** Save button props. */
    submitTrigger?: Omit<ComponentProps<typeof ComponentParts.SubmitTrigger>, 'children'>
    /** Cancel button props. */
    cancelTrigger?: Omit<ComponentProps<typeof ComponentParts.CancelTrigger>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/editable-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/editable
 * @example
 * <Editable parts={{ root: { defaultValue: "Spark" } }}>{#snippet label()}Project name{/snippet}</Editable>
 */
export const Editable = Object.assign(AssembledComponent, ComponentParts)
