'use client'

import './styles.css'

import type { ComponentProps, InputEvent, MouseEvent, ReactNode, Ref } from 'react'
import { useRef, useState } from 'react'
import { Field as FieldParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconX } from '@tabler/icons-react'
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
  /**
   * Show an inline clear button while the input has a value. It sets the value to '' through
   * the native setter and dispatches an `input` event, so controlled inputs and form libraries
   * see an ordinary edit, then focuses the input. Hidden while disabled or read-only.
   */
  clearable?: boolean
  /** Accessible name and tooltip of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `x` icon. */
  clearIcon?: ReactNode
  /** Extra items after the input inside the control box, such as an action button. */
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
 * <Field label="Search" startIcon={<SearchIcon />} clearable parts={{ input: { type: "search" } }} />
 */
export const Field = Object.assign(
  function Field({
    label,
    helperText,
    errorText,
    startIcon,
    endIcon,
    clearable = false,
    clearLabel = 'Clear',
    clearIcon = <IconX />,
    endSlot,
    parts = {},
  }: FieldProps) {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const controlledValue = parts.input?.value
    const [typed, setTyped] = useState(() => hasValue(parts.input?.defaultValue))
    const filled = controlledValue !== undefined ? hasValue(controlledValue) : typed
    const blocked =
      parts.root?.disabled || parts.root?.readOnly || parts.input?.disabled || parts.input?.readOnly
    const inputProps = clearable
      ? {
          ...parts.input,
          ref: mergeRefs(inputRef, parts.input?.ref),
          onInput: (event: InputEvent<HTMLInputElement>) => {
            setTyped(event.currentTarget.value !== '')
            parts.input?.onInput?.(event)
          },
        }
      : parts.input

    function clear() {
      const input = inputRef.current
      if (!input) return
      // The native setter keeps React's value tracker in step, so onChange fires for the event.
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '')
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.focus()
    }

    return (
      <FieldParts.Root {...parts.root}>
        <FieldParts.Label {...parts.label}>
          {label}
          <FieldParts.RequiredIndicator {...parts.requiredIndicator} />
        </FieldParts.Label>
        <FieldControl data-clearable={clearable ? '' : undefined} {...parts.control}>
          {startIcon != null && (
            <span data-slot="icon" aria-hidden="true">
              {startIcon}
            </span>
          )}
          <FieldParts.Input {...inputProps} />
          {endIcon != null && (
            <span data-slot="icon" aria-hidden="true">
              {endIcon}
            </span>
          )}
          {clearable && filled && !blocked && (
            <Button.Root
              variant="inline"
              backdrop
              data-icon-only=""
              aria-label={clearLabel}
              title={clearLabel}
              onClick={clear}
            >
              <span data-slot="icon" aria-hidden="true">
                {clearIcon}
              </span>
            </Button.Root>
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

function hasValue(value: unknown) {
  return value != null && String(value) !== ''
}

function mergeRefs<T>(...refs: (Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }
  }
}
