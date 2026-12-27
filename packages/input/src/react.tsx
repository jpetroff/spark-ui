'use client'

import './styles.css'

import type { ComponentProps, InputEvent, ReactNode, Ref } from 'react'
import { createElement, useEffect, useRef, useState } from 'react'
import { Field as FieldParts, useFieldContext } from '@spark/field/react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconX } from '@tabler/icons-react'
import { InputControl, type InputControlProps } from './react/input-control.tsx'
import { InputSlot, type InputSlotProps } from './react/input-slot.tsx'
export { InputControl, type InputControlProps } from './react/input-control.tsx'
export { InputSlot, type InputSlotProps } from './react/input-slot.tsx'

/**
 * Native text controls drawn inside a control box with optional icons. They carry no label:
 * wrap them in Field, which names them and connects helper and error text, or pass aria-label.
 * Inside a Field they take their id, aria-describedby and the required, invalid, disabled and
 * read-only states from the field context.
 * Add application classes through `className` and `parts` (className in React, class in Svelte).
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
interface ControlSlots {
  /** Leading icon inside the control box, rendered in the shared icon slot. */
  startIcon?: ReactNode
  /** Trailing icon inside the control box, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Extra items after the native control inside the box, such as an action button. */
  endSlot?: ReactNode
  /** Props for the nested primitives. */
  parts?: {
    /** Box around the native control and its icons; it shows focus with :focus-within. */
    control?: Omit<InputControlProps, 'children'>
  }
}

/** Single-line text input. Every native input prop goes to the input element. */
export interface InputProps
  extends Omit<ComponentProps<typeof FieldParts.Input>, 'children'>, ControlSlots {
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
}

/**
 * Multi-line text input. Every native textarea prop goes to the textarea element. The textarea
 * holds the box's padding, so its scrollbar and resize handle touch the border on every side
 * without a slot. Slots sit around it: start and end beside the first line, top and bottom
 * across the whole box.
 */
export interface TextareaProps
  extends
    Omit<ComponentProps<typeof FieldParts.Textarea>, 'children'>,
    Omit<ControlSlots, 'parts'> {
  /** Items before the text, after startIcon. */
  startSlot?: ReactNode
  /** Items after the text, after endIcon, such as an action button. */
  endSlot?: ReactNode
  /** Row above the text, such as a toolbar or attachments. */
  topSlot?: ReactNode
  /** Row below the text, such as actions or a character count. */
  bottomSlot?: ReactNode
  /** Props for the nested primitives. */
  parts?: ControlSlots['parts'] & {
    /** Column holding startIcon and startSlot. */
    startSlot?: TextareaSlotProps
    /** Column holding endIcon and endSlot. */
    endSlot?: TextareaSlotProps
    /** Row holding topSlot. */
    topSlot?: TextareaSlotProps
    /** Row holding bottomSlot. */
    bottomSlot?: TextareaSlotProps
  }
}

type TextareaSlotProps = Omit<InputSlotProps, 'children' | 'side'>

/**
 * Native select. Its children are the option elements; the button that shows the selected one
 * is added before them. For a button of your own, compose NativeSelect.Native.
 */
export interface NativeSelectProps extends ComponentProps<typeof FieldParts.Select>, ControlSlots {}

function Icon({ children }: { children: ReactNode }) {
  return children == null ? null : (
    <span data-slot="icon" aria-hidden="true">
      {children}
    </span>
  )
}

/**
 * Assembled text input with attached subcomponents. Customize it freely.
 * @example
 * <Field label="Email"><Input type="email" name="email" startIcon={<MailIcon />} /></Field>
 * <Input aria-label="Search" type="search" startIcon={<SearchIcon />} clearable />
 */
export const Input = Object.assign(
  function Input({
    startIcon,
    endIcon,
    endSlot,
    clearable = false,
    clearLabel = 'Clear',
    clearIcon = <IconX />,
    parts = {},
    ref,
    onInput,
    ...props
  }: InputProps) {
    const field = useFieldContext()
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [typed, setTyped] = useState(() => hasValue(props.defaultValue))
    const filled = props.value !== undefined ? hasValue(props.value) : typed
    const blocked = props.disabled || props.readOnly || field?.disabled || field?.readOnly

    function clear() {
      const input = inputRef.current
      if (!input) return
      // The native setter keeps React's value tracker in step, so onChange fires for the event.
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '')
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.focus()
    }

    return (
      <InputControl data-clearable={clearable ? '' : undefined} {...parts.control}>
        <Icon>{startIcon}</Icon>
        <FieldParts.Input
          {...props}
          ref={mergeRefs(inputRef, ref)}
          onInput={(event: InputEvent<HTMLInputElement>) => {
            setTyped(event.currentTarget.value !== '')
            onInput?.(event)
          }}
        />
        <Icon>{endIcon}</Icon>
        {clearable && filled && !blocked && (
          <Button.Root
            variant="inline"
            backdrop
            data-icon-only=""
            aria-label={clearLabel}
            title={clearLabel}
            onClick={clear}
          >
            <Icon>{clearIcon}</Icon>
          </Button.Root>
        )}
        {endSlot}
      </InputControl>
    )
  },
  {
    /** Box around the native control and its icons. */
    Control: InputControl,
    /** The bare native input, bound to the surrounding field. */
    Native: FieldParts.Input,
  },
)

/**
 * Assembled multi-line input. The box grows with the textarea; icons stay beside the first line.
 * @example
 * <Field label="Bio"><Textarea rows={3} placeholder="Tell us about yourself" /></Field>
 * <Textarea aria-label="Message" bottomSlot={<Button variant="inline">Attach</Button>} />
 */
export const Textarea = Object.assign(
  function Textarea({
    startIcon,
    endIcon,
    startSlot,
    endSlot,
    topSlot,
    bottomSlot,
    parts = {},
    ...props
  }: TextareaProps) {
    return (
      <InputControl {...parts.control}>
        {present(topSlot) && (
          <InputSlot {...parts.topSlot} side="top">
            {topSlot}
          </InputSlot>
        )}
        {(present(startIcon) || present(startSlot)) && (
          <InputSlot {...parts.startSlot} side="start">
            <Icon>{startIcon}</Icon>
            {startSlot}
          </InputSlot>
        )}
        <FieldParts.Textarea {...props} />
        {(present(endIcon) || present(endSlot)) && (
          <InputSlot {...parts.endSlot} side="end">
            <Icon>{endIcon}</Icon>
            {endSlot}
          </InputSlot>
        )}
        {present(bottomSlot) && (
          <InputSlot {...parts.bottomSlot} side="bottom">
            {bottomSlot}
          </InputSlot>
        )}
      </InputControl>
    )
  },
  {
    Control: InputControl,
    Native: FieldParts.Textarea,
    /** Area on one side of the textarea, inside the box. */
    Slot: InputSlot,
  },
)

/**
 * Assembled native select. Use Select for a styled popup listbox.
 * @example
 * <Field label="Country">
 *   <NativeSelect defaultValue="fi"><option value="fi">Finland</option></NativeSelect>
 * </Field>
 */
export const NativeSelect = Object.assign(
  function NativeSelect({
    startIcon,
    endIcon,
    endSlot,
    parts = {},
    children,
    ...props
  }: NativeSelectProps) {
    // A list box shows its options in place and has no button.
    const listbox = props.multiple || Number(props.size) > 1
    return (
      <InputControl {...parts.control}>
        <Icon>{startIcon}</Icon>
        <FieldParts.Select {...props}>
          {!listbox && <SelectedOption />}
          {children}
        </FieldParts.Select>
        <Icon>{endIcon}</Icon>
        {endSlot}
      </InputControl>
    )
  },
  { Control: InputControl, Native: FieldParts.Select },
)

// The browser copies the selected option into this element, on server-rendered pages before React
// hydrates. Constant raw content keeps React from comparing or clearing that copy.
const selectedContent = createElement('selectedcontent', {
  dangerouslySetInnerHTML: { __html: '' },
  suppressHydrationWarning: true,
})

/** Button of a customizable select, showing the selected option. */
function SelectedOption() {
  const ref = useRef<HTMLButtonElement>(null)

  // Browsers copy the option when the selection changes, not when the option's own content does.
  useEffect(() => {
    const select = ref.current?.closest('select')
    const target = ref.current?.querySelector('selectedcontent')
    if (!select || !target || !('HTMLSelectedContentElement' in window)) return
    const observer = new MutationObserver((changes) => {
      const option = select.selectedOptions[0]
      if (!option || !changes.some((change) => option.contains(change.target))) return
      target.replaceChildren(...option.cloneNode(true).childNodes)
    })
    observer.observe(select, { characterData: true, childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <button ref={ref} type="button">
      {selectedContent}
    </button>
  )
}

const present = (node: ReactNode) => node != null && node !== false && node !== ''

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
