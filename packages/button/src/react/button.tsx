'use client'

import type { ComponentProps } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import {
  baseClass,
  classes,
  variants,
  sizeClass,
  type ButtonVariant,
  type ButtonSize,
} from '../common/variants.ts'

export type ButtonProps = ComponentProps<'button'> & {
  /**
   * Visual style. `inline` fits inside other components (inputs, tags, list rows, running text):
   * it has no fill, its box is exactly one icon or one text line, and hover and press only change
   * the text or icon color, so it never changes the height of its host.
   */
  variant?: ButtonVariant
  /** Density of the button. Ignored by the `inline` variant, which follows its host. */
  size?: ButtonSize
  /**
   * Inline variant only: paint a hover and press plate behind the button. The plate extends
   * past the button by `--button-inline-inset` (default one space unit) without taking layout
   * space, so the host's internal layout is unchanged.
   */
  backdrop?: boolean
}

export function Button({
  className,
  variant = 'default',
  size = 'default',
  backdrop = false,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      data-backdrop={backdrop ? '' : undefined}
      {...props}
      type={type}
      data-slot="button"
      className={cn(baseClass, variants[variant], sizeClass(variant, size), className)}
    />
  )
}

/** Icon slot: one icon, sized by --button-icon-size. Decorative; name icon-only buttons with aria-label. */
export function ButtonIcon({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="icon"
      className={cn(classes.icon, className)}
    />
  )
}

/** Label text: one line, clipped with an ellipsis when the button is narrower than its content. */
export function ButtonLabel({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} className={cn(classes.label, className)} />
}

/** Keyboard shortcut chip, such as "⌘E". */
export function ButtonShortcut({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd {...props} className={cn(classes.shortcut, className)} />
}
