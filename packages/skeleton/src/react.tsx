import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import {
  SkeletonBar,
  SkeletonBlock,
  SkeletonIcon,
  SkeletonItem,
  SkeletonRoot,
} from './react/skeleton.tsx'
export { skeletonWidth, skeletonWidths } from './common/anatomy.ts'
export type { SkeletonLength } from './common/anatomy.ts'
export type {
  SkeletonBarProps,
  SkeletonBlockProps,
  SkeletonIconProps,
  SkeletonItemProps,
  SkeletonRootProps,
} from './react/skeleton.tsx'

/** Editable assembled Skeleton list. Subcomponents remain available as Skeleton.Root, etc. */
export interface SkeletonProps extends Omit<ComponentProps<typeof SkeletonRoot>, 'children'> {
  /** Number of placeholder rows. Show about as many as the real list fills, not more. */
  count?: number
  /** Give every row an icon placeholder, when the real rows have icons. */
  icon?: boolean
  /** Announced in place of the rows. */
  label?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Every row; `index` and `width` are set per row unless given here. */
    item?: Omit<ComponentProps<typeof SkeletonItem>, 'icon'>
  }
}

/**
 * Placeholder rows for a list whose items are loading, inside one status region. Rows use the
 * theme's `data-combo` row layout, so they match Menu, Select and TreeView rows at every density,
 * and their text widths vary so the column reads as text. The shimmer comes from the theme
 * (loading.css); every bar runs it on the same beat.
 * @example
 * <Skeleton count={4} icon label="Loading files" />
 * <Skeleton.Root label="Loading profile">
 *   <Skeleton.Icon round size={40} />
 *   <Skeleton.Bar width={40} />
 * </Skeleton.Root>
 */
export const Skeleton = Object.assign(
  function Skeleton({ count = 3, icon = false, label, parts = {}, ...props }: SkeletonProps) {
    return (
      <SkeletonRoot label={label} {...props}>
        {Array.from({ length: count }, (_, index) => (
          <SkeletonItem key={index} index={index} icon={icon} {...parts.item} />
        ))}
      </SkeletonRoot>
    )
  },
  {
    Root: SkeletonRoot,
    Item: SkeletonItem,
    Bar: SkeletonBar,
    Icon: SkeletonIcon,
    Block: SkeletonBlock,
  },
)
