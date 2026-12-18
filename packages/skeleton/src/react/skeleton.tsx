import type { CSSProperties, ComponentProps, ReactNode } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import { classes, skeletonVars, skeletonWidth, type SkeletonLength } from '../common/anatomy.ts'

type SpanProps = ComponentProps<'span'>

const withVars = (vars: Parameters<typeof skeletonVars>[0], style?: CSSProperties) =>
  ({ ...skeletonVars(vars), ...style }) as CSSProperties

export type SkeletonRootProps = ComponentProps<'div'> & {
  /** Announced to assistive technology in place of the hidden placeholders. */
  label?: ReactNode
}

/**
 * Loading region: role="status" with a visually hidden label. Wrap one region around every
 * placeholder of a loading section, so screen readers hear one "Loading" instead of shapes.
 */
export function SkeletonRoot({ className, label = 'Loading', children, ...props }: SkeletonRootProps) {
  return (
    <div role="status" {...props} className={cn(classes.root, className)}>
      <span className="spark-visually-hidden">{label}</span>
      {children}
    </div>
  )
}

export type SkeletonBarProps = SpanProps & {
  /**
   * Width of the bar: a CSS length, or a number read as a percentage. A number also keeps that
   * fraction of 10em as a floor, for containers sized by their content. Default 100%.
   */
  width?: SkeletonLength
}

/** One line of text that has not arrived: as tall as the line, the fill a band through it. */
export function SkeletonBar({ className, width, style, ...props }: SkeletonBarProps) {
  return (
    <span
      aria-hidden="true"
      data-skeleton="bar"
      {...props}
      style={withVars({ width }, style)}
      className={cn(classes.bar, className)}
    />
  )
}

export type SkeletonIconProps = SpanProps & {
  /** A circle, such as an avatar, instead of an icon square. */
  round?: boolean
  /** Side length; a number is pixels. Default: the density's --size-icon. */
  size?: SkeletonLength
}

/** An icon or avatar that has not arrived. Takes the shared icon slot, so columns line up. */
export function SkeletonIcon({ className, round = false, size, style, ...props }: SkeletonIconProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="icon"
      data-skeleton="icon"
      data-shape={round ? 'circle' : undefined}
      {...props}
      style={withVars({ size }, style)}
      className={cn(classes.icon, className)}
    />
  )
}

export type SkeletonBlockProps = SpanProps & {
  /** Width: a CSS length, or a number read as a percentage. Default 100%. */
  width?: SkeletonLength
  /** Height: a CSS length, or a number of pixels. Default 4rem. */
  height?: SkeletonLength
}

/** A surface that has not arrived, such as a chart, an image or a paragraph. */
export function SkeletonBlock({ className, width, height, style, ...props }: SkeletonBlockProps) {
  return (
    <span
      aria-hidden="true"
      data-skeleton="block"
      {...props}
      style={withVars({ width, height }, style)}
      className={cn(classes.block, className)}
    />
  )
}

export type SkeletonItemProps = Omit<SpanProps, 'children'> & {
  /** Show an icon placeholder before the text. */
  icon?: boolean
  /** Text width. Default: the width at `index` in the skeleton width cycle. */
  width?: SkeletonLength
  /** Position in a list; picks a varied text width. */
  index?: number
}

/**
 * A list row that has not arrived: a `data-combo="block"` row with an optional icon and one
 * text bar, so it is exactly as tall as the Menu, Select, Combobox or TreeView row it replaces.
 * A `data-combo` prop such as "block sm" replaces the default.
 */
export function SkeletonItem({ className, icon = false, width, index = 0, ...props }: SkeletonItemProps) {
  return (
    <span
      aria-hidden="true"
      data-combo="block"
      data-skeleton="item"
      {...props}
      className={cn(classes.item, className)}
    >
      {icon && (
        <span data-combo="leading">
          <SkeletonIcon />
        </span>
      )}
      <span data-combo="mid">
        <SkeletonBar width={width ?? skeletonWidth(index)} />
      </span>
    </span>
  )
}
