import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Pagination as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/pagination-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Pagination. Subcomponents remain available as Pagination.Root, etc. */
export interface PaginationProps {
  /** Accessible name of the navigation landmark. */
  label?: string
  /** Accessible name of the previous-page button. */
  prevLabel?: string
  /** Accessible name of the next-page button. */
  nextLabel?: string
  /** Previous-page icon. Defaults to the Tabler `chevron-left` icon. */
  prevIcon?: Snippet
  /** Next-page icon. Defaults to the Tabler `chevron-right` icon. */
  nextIcon?: Snippet
  /** Gap marker between page ranges. Defaults to the Tabler `dots` icon. */
  ellipsisIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** count, pageSize, page/defaultPage, siblingCount, boundaryCount and onPageChange. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Previous-page trigger props, merged into its icon-only Button (variant="ghost"). */
    prevTrigger?: Omit<ComponentProps<typeof ComponentParts.PrevTrigger>, 'children' | 'asChild'>
    /** Props shared by page items, merged into their Buttons (variant="ghost"). */
    item?: Omit<
      ComponentProps<typeof ComponentParts.Item>,
      'children' | 'type' | 'value' | 'asChild'
    >
    /** Props shared by gaps. */
    ellipsis?: Omit<ComponentProps<typeof ComponentParts.Ellipsis>, 'children' | 'index'>
    /** Next-page trigger props, merged into its icon-only Button (variant="ghost"). */
    nextTrigger?: Omit<ComponentProps<typeof ComponentParts.NextTrigger>, 'children' | 'asChild'>
  }
}

/**
 * Editable markup lives in ./svelte/pagination-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/pagination
 * @example
 * <Pagination parts={{ root: { count: 120, pageSize: 10 } }} />
 */
export const Pagination = Object.assign(AssembledComponent, ComponentParts)
