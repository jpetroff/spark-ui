'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Field as FieldParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/**
 * Editable assembled Field component. Customize its markup and props for your application.
 * Field.Root and the other subcomponents remain available for custom compositions.
 * Add application classes through `parts` (className in React, class in Svelte).
 * Tailwind users can put utility strings in those same class props after configuring
 * Tailwind in their application; this component does not require it.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
export interface FieldProps {
  /** Associated label. It names the child control through the field's ids. */
  label: ReactNode
  /** Extra content at the end of the label row, such as a hint or a counter. */
  labelEnd?: ReactNode
  /** Optional hint connected to the control through aria-describedby. */
  helperText?: ReactNode
  /** Optional error, shown when parts.root.invalid is true. */
  errorText?: ReactNode
  /**
   * The control: Input, Textarea, NativeSelect, Combobox, Select, Slider, NumberInput or any
   * other input. Spark inputs read the field context for their ids and for the required,
   * invalid, disabled and read-only states, so set those once on parts.root.
   */
  children: ReactNode
  /** Props for the nested primitives. Add or remove entries with the markup. */
  parts?: {
    /** required, invalid, disabled, readOnly, ids and layout classes. */
    root?: Omit<ComponentProps<typeof FieldParts.Root>, 'children'>
    /** Associated label classes and events. */
    label?: Omit<ComponentProps<typeof FieldParts.Label>, 'children'>
    /** Required marker; only shown when required. */
    requiredIndicator?: Omit<ComponentProps<typeof FieldParts.RequiredIndicator>, 'children'>
    /** Hint classes and DOM props. */
    helperText?: Omit<ComponentProps<typeof FieldParts.HelperText>, 'children'>
    /** Error classes and DOM props. */
    errorText?: Omit<ComponentProps<typeof FieldParts.ErrorText>, 'children'>
  }
}

/**
 * Assembled wrapper with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/field
 * Field draws the label, required marker, helper and error text; the child draws the control.
 * @example
 * <Field label="Email" helperText="Use your work email." parts={{ root: { required: true } }}>
 *   <Input type="email" name="email" />
 * </Field>
 * <Field label="Country"><Combobox items={countries} /></Field>
 * <Field label="Volume"><Slider parts={{ root: { defaultValue: [40] } }} /></Field>
 */
export const Field = Object.assign(function Field({
  label,
  labelEnd,
  helperText,
  errorText,
  children,
  parts = {},
}: FieldProps) {
  const fieldLabel = (
    <FieldParts.Label {...parts.label}>
      {label}
      <FieldParts.RequiredIndicator {...parts.requiredIndicator} />
    </FieldParts.Label>
  )
  return (
    <FieldParts.Root {...parts.root}>
      {labelEnd != null ? (
        <div data-scope="field" data-part="label-row" className="spark-field-label-row">
          {fieldLabel}
          {labelEnd}
        </div>
      ) : (
        fieldLabel
      )}
      {children}
      {helperText != null && (
        <FieldParts.HelperText {...parts.helperText}>{helperText}</FieldParts.HelperText>
      )}
      {errorText != null && (
        <FieldParts.ErrorText {...parts.errorText}>{errorText}</FieldParts.ErrorText>
      )}
    </FieldParts.Root>
  )
}, FieldParts)
