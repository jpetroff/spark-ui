export const variants = {
  default: 'spark-button-default',
  secondary: 'spark-button-secondary',
  outline: 'spark-button-outline',
  ghost: 'spark-button-ghost',
  inline: 'spark-button-inline',
}
/** Sizes are data-combo keywords on the root: the block loads that density profile itself. */
export const sizes = {
  default: 'block',
  sm: 'block sm',
  lg: 'block lg',
  icon: 'block square',
}
/**
 * Button anatomy. Parts sit directly inside the native button, which is the combo block itself:
 * the icon is a leading (or trailing) slot, the label the mid column, the shortcut a trailing slot.
 */
export const classes = {
  root: 'spark-button',
  icon: 'spark-button-icon-slot',
  label: 'spark-button-label',
  shortcut: 'spark-button-shortcut',
} as const
export const baseClass = classes.root
export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

/**
 * data-combo value for a variant and size; `square` (icon-only) keeps the size's density. The
 * inline variant is no block: it is one icon or one text line tall and follows the density of
 * its host, so `size` is ignored for it.
 */
export function comboFor(
  variant: ButtonVariant,
  size: ButtonSize,
  square = false,
): string | undefined {
  if (variant === 'inline') return undefined
  return square && size !== 'icon' ? `${sizes[size]} square` : sizes[size]
}
