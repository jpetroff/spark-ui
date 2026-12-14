export const variants = {
  default: 'spark-button-default',
  secondary: 'spark-button-secondary',
  outline: 'spark-button-outline',
  ghost: 'spark-button-ghost',
  inline: 'spark-button-inline',
}
export const sizes = { default: 'spark-button-md', sm: 'spark-button-sm', lg: 'spark-button-lg', icon: 'spark-button-icon' }
export const baseClass = 'spark-button'
export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

/**
 * Size class for a variant. The inline variant has no size of its own: it is one icon or one text
 * line tall and follows the density of its host, so `size` is ignored for it.
 */
export function sizeClass(variant: ButtonVariant, size: ButtonSize): string | undefined {
  return variant === 'inline' ? undefined : sizes[size]
}
