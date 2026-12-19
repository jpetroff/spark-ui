'use client'

import type { ComponentProps } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'

export interface InputSlotProps extends ComponentProps<'div'> {
  /** Edge of the textarea the slot sits on. start and end follow the text direction. */
  side: 'start' | 'end' | 'top' | 'bottom'
}

/**
 * Area beside a textarea inside its control box. start and end are columns level with the first
 * line; top and bottom are rows across the whole box. Clicking its empty space focuses the
 * textarea.
 * @example
 * <Textarea.Control>
 *   <Textarea.Native rows={3} />
 *   <Textarea.Slot side="bottom"><Button variant="inline">Attach</Button></Textarea.Slot>
 * </Textarea.Control>
 */
export function InputSlot({ side, className, ...props }: InputSlotProps) {
  return (
    <div
      data-scope="input"
      data-part="slot"
      {...props}
      data-side={side}
      className={cn('spark-input-slot', className)}
    />
  )
}
