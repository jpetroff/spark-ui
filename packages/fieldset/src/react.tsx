'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Fieldset as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Fieldset. Subcomponents remain available as Fieldset.Root, etc. */
export interface FieldsetProps {
  /** Group caption. */
  legend: ReactNode
  /** Supporting text under the group. */
  helperText?: ReactNode
  /** Message shown while parts.root.invalid is true. */
  errorText?: ReactNode
  /** Controls in the group, such as Field, Checkbox or RadioGroup. The legend names a RadioGroup or SegmentGroup inside. */
  children?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** invalid, disabled and native fieldset props. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Legend props. */
    legend?: Omit<ComponentProps<typeof ComponentParts.Legend>, 'children'>
    /** Helper text props. */
    helperText?: Omit<ComponentProps<typeof ComponentParts.HelperText>, 'children'>
    /** Error text props. */
    errorText?: Omit<ComponentProps<typeof ComponentParts.ErrorText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/fieldset
 * @example
 * <Fieldset legend="Contact" helperText="We only use this for receipts."><Field label="Email"><Input type="email" /></Field></Fieldset>
 */
export const Fieldset = Object.assign(function Fieldset({
  legend,
  helperText,
  errorText,
  children,
  parts = {},
}: FieldsetProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Legend {...parts.legend}>{legend}</ComponentParts.Legend>
      {children}
      {helperText != null && (
        <ComponentParts.HelperText {...parts.helperText}>{helperText}</ComponentParts.HelperText>
      )}
      {errorText != null && (
        <ComponentParts.ErrorText {...parts.errorText}>{errorText}</ComponentParts.ErrorText>
      )}
    </ComponentParts.Root>
  )
}, ComponentParts)
