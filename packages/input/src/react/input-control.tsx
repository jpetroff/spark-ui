'use client'

import type { ComponentProps, MouseEvent } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'

export interface InputControlProps extends ComponentProps<'div'> {}

/**
 * Visual box around a native input, textarea or select and its icons. It draws the border,
 * hover, invalid, disabled and `:focus-within` ring, so focus shows the same way whether the
 * native control itself or an extra item (such as a clear button) has focus. Clicking the box or
 * an icon focuses the native control. Around a textarea, put icons and extra items in InputSlot.
 * @example
 * <Input.Control>
 *   <span data-slot="icon" aria-hidden="true"><SearchIcon /></span>
 *   <Input.Native type="search" />
 * </Input.Control>
 */
export function InputControl({ className, onMouseDown, ...props }: InputControlProps) {
  function focusControl(event: MouseEvent<HTMLDivElement>) {
    onMouseDown?.(event)
    // Icons ignore pointer events, so clicks on them and on the padding land on the box, or on
    // the slot around them.
    const box = event.currentTarget
    const target = event.target as Element
    if (event.defaultPrevented || (target !== box && !target.matches('.spark-input-slot'))) return
    // The box's own control comes first: a slot may hold another input or select.
    const control =
      box.querySelector<HTMLElement>(':scope > :is(input, textarea, select)') ??
      box.querySelector<HTMLElement>('input, textarea, select')
    if (!control || control.matches(':disabled')) return
    event.preventDefault()
    control.focus()
  }

  return (
    <div
      data-scope="input"
      data-part="control"
      {...props}
      className={cn('spark-input-control', className)}
      onMouseDown={focusControl}
    />
  )
}
