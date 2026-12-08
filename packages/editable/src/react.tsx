'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Editable as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Editable. Subcomponents remain available as Editable.Root, etc. */
export interface EditableProps {
  /** Visible label. */
  label: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/editable
 * @example
 * <Editable label="Project name" parts={{ root: { defaultValue: "Spark", placeholder: "Untitled" } }} />
 */
export const Editable = Object.assign(function Editable({
  label,
  editLabel = 'Edit',
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  parts = {},
}: EditableProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Area {...parts.area}>
        <ComponentParts.Input {...parts.input} />
        <ComponentParts.Preview {...parts.preview} />
      </ComponentParts.Area>
      <ComponentParts.Context>
        {(editable) => (
          <ComponentParts.Control {...parts.control}>
            {editable.editing ? (
              <>
                <ComponentParts.SubmitTrigger aria-label={submitLabel} {...parts.submitTrigger}>
                  {submitLabel}
                </ComponentParts.SubmitTrigger>
                <ComponentParts.CancelTrigger aria-label={cancelLabel} {...parts.cancelTrigger}>
                  {cancelLabel}
                </ComponentParts.CancelTrigger>
              </>
            ) : (
              <ComponentParts.EditTrigger aria-label={editLabel} {...parts.editTrigger}>
                {editLabel}
              </ComponentParts.EditTrigger>
            )}
          </ComponentParts.Control>
        )}
      </ComponentParts.Context>
    </ComponentParts.Root>
  )
}, ComponentParts)
