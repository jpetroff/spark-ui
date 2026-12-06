'use client'

import './styles.css'

import type { ComponentProps, MouseEvent, ReactNode } from 'react'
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
export interface FieldControlProps extends ComponentProps<'div'> {}

/**
 * Visual box around an input, textarea or native select and its icons. It draws the border,
 * hover, invalid, disabled and `:focus-within` ring, so focus shows the same way whether the
 * input itself or an extra item (such as a clear button) has focus. Clicking the box or an
 * icon focuses the input.
 * @example
 * <Field.Control>
 *   <span data-slot="icon" aria-hidden="true"><SearchIcon /></span>
 *   <Field.Input />
 * </Field.Control>
 */
export function FieldControl({ className, onMouseDown, ...props }: FieldControlProps) {
  function focusControl(event: MouseEvent<HTMLDivElement>) {
    onMouseDown?.(event)
    // Icons ignore pointer events, so clicks on them and on the padding land on the box.
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    const control = event.currentTarget.querySelector<HTMLElement>('input, textarea, select')
    if (!control || control.matches(':disabled')) return
    event.preventDefault()
    control.focus()
  }

  return (
    <div
      data-scope="field"
      data-part="control"
      {...props}
      className={['spark-field-control', className].filter(Boolean).join(' ')}
      onMouseDown={focusControl}
    />
  )
}

export interface FieldProps {
  /** Associated input label. */
  label: ReactNode
  /** Optional hint connected to the input. */
  helperText?: ReactNode
  /** Optional error, shown when parts.root.invalid is true. */
  errorText?: ReactNode
  /** Leading icon inside the control box, rendered in the shared icon slot. */
  startIcon?: ReactNode
  /** Trailing icon inside the control box, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Extra items after the input inside the control box, such as a clear button. */
  endSlot?: ReactNode
  /** Props for the nested primitives. Add or remove entries with the markup. */
  parts?: {
    /** required, invalid, disabled, readOnly and layout classes. */
    root?: Omit<ComponentProps<typeof FieldParts.Root>, 'children'>
    /** Associated label classes and events. */
    label?: Omit<ComponentProps<typeof FieldParts.Label>, 'children'>
    /** Required marker; only shown when required. */
    requiredIndicator?: Omit<ComponentProps<typeof FieldParts.RequiredIndicator>, 'children'>
    /** Box around the input and its icons; it shows focus with :focus-within. */
    control?: Omit<FieldControlProps, 'children'>
    /** Input type, name, value/defaultValue, placeholder, ref and events. */
    input?: Omit<ComponentProps<typeof FieldParts.Input>, 'children'>
    /** Hint classes and DOM props. */
    helperText?: Omit<ComponentProps<typeof FieldParts.HelperText>, 'children'>
    /** Error classes and DOM props. */
    errorText?: Omit<ComponentProps<typeof FieldParts.ErrorText>, 'children'>
  }
}

/**
 * Assembled component with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/field
 * This version renders an input; replace Input with Textarea/Select and update parts.input when needed.
 * @example
 * <Field label="Email" helperText="Use your work email." parts={{ root: { required: true }, input: { type: "email", name: "email" } }} />
 * <Field label="Search" startIcon={<SearchIcon />} parts={{ input: { type: "search" } }} />
 */
export const Field = Object.assign(
  function Field({
    label,
    helperText,
    errorText,
    startIcon,
    endIcon,
    endSlot,
    parts = {},
  }: FieldProps) {
    return (
      <FieldParts.Root {...parts.root}>
        <FieldParts.Label {...parts.label}>
          {label}
          <FieldParts.RequiredIndicator {...parts.requiredIndicator} />
        </FieldParts.Label>
        <FieldControl {...parts.control}>
          {startIcon != null && (
            <span data-slot="icon" aria-hidden="true">
              {startIcon}
            </span>
          )}
          <FieldParts.Input {...parts.input} />
          {endIcon != null && (
            <span data-slot="icon" aria-hidden="true">
              {endIcon}
            </span>
          )}
          {endSlot}
        </FieldControl>
        {helperText != null && (
          <FieldParts.HelperText {...parts.helperText}>{helperText}</FieldParts.HelperText>
        )}
        {errorText != null && (
          <FieldParts.ErrorText {...parts.errorText}>{errorText}</FieldParts.ErrorText>
        )}
      </FieldParts.Root>
    )
  },
  {
    ...FieldParts,
    Control: FieldControl,
  },
)
