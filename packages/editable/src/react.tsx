'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { Editable as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/editable
 * @example
 * <Field label="Project name"><Editable parts={{ root: { defaultValue: "Spark", placeholder: "Untitled" } }} /></Field>
 */
export const Editable = Object.assign(function Editable({
  editLabel = 'Edit',
  submitLabel = 'Save',
  cancelLabel = 'Cancel',
  parts = {},
}: EditableProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Area {...parts.area}>
        <ComponentParts.Input {...parts.input} />
        <ComponentParts.Preview {...parts.preview} />
      </ComponentParts.Area>
      <ComponentParts.Context>
        {(editable) => (
          <ComponentParts.Control {...parts.control}>
            {editable.editing ? (
              <>
                <ComponentParts.SubmitTrigger
                  aria-label={submitLabel}
                  {...parts.submitTrigger}
                  asChild
                >
                  <Button>{submitLabel}</Button>
                </ComponentParts.SubmitTrigger>
                <ComponentParts.CancelTrigger
                  aria-label={cancelLabel}
                  {...parts.cancelTrigger}
                  asChild
                >
                  <Button variant="outline">{cancelLabel}</Button>
                </ComponentParts.CancelTrigger>
              </>
            ) : (
              <ComponentParts.EditTrigger aria-label={editLabel} {...parts.editTrigger} asChild>
                <Button variant="outline">{editLabel}</Button>
              </ComponentParts.EditTrigger>
            )}
          </ComponentParts.Control>
        )}
      </ComponentParts.Context>
    </ComponentParts.Root>
  )
}, ComponentParts)
