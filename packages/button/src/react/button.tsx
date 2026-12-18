'use client'

import type { ComponentProps, MouseEvent } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import {
  baseClass,
  classes,
  variants,
  comboFor,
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
  /** Density of the button. `icon` is a square at the default density. Ignored by `inline`. */
  size?: ButtonSize
  /**
   * Icon-only: a square at any size. The inline variant keeps the attribute and becomes a square
   * of the host's icon size.
   */
  'data-icon-only'?: '' | boolean
  /**
   * Inline variant only: paint a hover and press plate behind the button. The plate extends
   * past the button by `--s-button--inline-inset` (default one space unit) without taking layout
   * space, so the host's internal layout is unchanged.
   */
  backdrop?: boolean
  /**
   * Busy: the action is running. The button keeps its look and focus, shows a wait cursor,
   * sets aria-busy and data-loading, and ignores clicks (and the form submission a click
   * would start) until loading ends. Use `disabled` instead when the action is unavailable.
   * Add a shimmer with the `spark-shimmer-text` and `spark-shimmer-bg` classes, or use the
   * assembled Button's `shimmer` prop.
   */
  loading?: boolean
}

/** A loading button swallows activation, so a second click cannot repeat the running action. */
function ignoreWhileLoading(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault()
  event.stopPropagation()
}

export function Button({
  className,
  variant = 'default',
  size = 'default',
  backdrop = false,
  loading = false,
  type = 'button',
  'data-icon-only': iconOnly,
  onClick,
  ...props
}: ButtonProps) {
  const square = iconOnly != null && iconOnly !== false
  return (
    <button
      data-backdrop={backdrop ? '' : undefined}
      aria-busy={loading || undefined}
      {...props}
      onClick={loading ? ignoreWhileLoading : onClick}
      data-loading={loading ? '' : undefined}
      type={type}
      data-slot="button"
      data-combo={comboFor(variant, size, square)}
      data-icon-only={variant === 'inline' && square ? '' : undefined}
      className={cn(baseClass, variants[variant], className)}
    />
  )
}

export type ButtonIconProps = ComponentProps<'span'> & {
  /** After the label: the trailing slot instead of the leading one. */
  trailing?: boolean
}

/** Icon slot: one icon of the density's --size-icon. Decorative; name icon-only buttons with aria-label. */
export function ButtonIcon({ className, trailing = false, ...props }: ButtonIconProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="icon"
      data-combo={trailing ? 'trailing' : 'leading'}
      className={cn(classes.icon, className)}
    />
  )
}

/** Label text: one line, clipped with an ellipsis when the button is narrower than its content. */
export function ButtonLabel({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} data-combo="mid oneline" className={cn(classes.label, className)} />
}

/** Keyboard shortcut chip, such as "⌘E". */
export function ButtonShortcut({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd {...props} data-combo="trailing" className={cn(classes.shortcut, className)} />
}
