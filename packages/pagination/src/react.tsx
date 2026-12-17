'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Pagination as ComponentParts } from './react/ark/index.ts'
import { IconChevronLeft, IconChevronRight, IconDots } from '@tabler/icons-react'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

/** Editable assembled Pagination. Subcomponents remain available as Pagination.Root, etc. */
export interface PaginationProps {
  /** Accessible name of the navigation landmark. */
  label?: string
  /** Accessible name of the previous-page button. */
  prevLabel?: string
  /** Accessible name of the next-page button. */
  nextLabel?: string
  /** Previous-page icon. Defaults to the Tabler `chevron-left` icon. */
  prevIcon?: ReactNode
  /** Next-page icon. Defaults to the Tabler `chevron-right` icon. */
  nextIcon?: ReactNode
  /** Gap marker between page ranges. Defaults to the Tabler `dots` icon. */
  ellipsisIcon?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/pagination
 * @example
 * <Pagination parts={{ root: { count: 120, pageSize: 10 } }} />
 */
export const Pagination = Object.assign(function Pagination({
  label = 'Pagination',
  prevLabel = 'Previous page',
  nextLabel = 'Next page',
  prevIcon = <IconChevronLeft />,
  nextIcon = <IconChevronRight />,
  ellipsisIcon = <IconDots />,
  parts = {},
}: PaginationProps) {
  return (
    <ComponentParts.Root aria-label={label} {...parts.root}>
      <ComponentParts.PrevTrigger aria-label={prevLabel} {...parts.prevTrigger} asChild>
        <Button variant="ghost" icon={prevIcon} />
      </ComponentParts.PrevTrigger>
      <ComponentParts.Context>
        {(pagination) =>
          pagination.pages.map((page, index) =>
            page.type === 'page' ? (
              <ComponentParts.Item
                {...parts.item}
                key={index}
                type="page"
                value={page.value}
                asChild
              >
                <Button variant="ghost">{page.value}</Button>
              </ComponentParts.Item>
            ) : (
              <ComponentParts.Ellipsis {...parts.ellipsis} key={index} index={index}>
                <span data-slot="icon" aria-hidden="true">
                  {ellipsisIcon}
                </span>
              </ComponentParts.Ellipsis>
            ),
          )
        }
      </ComponentParts.Context>
      <ComponentParts.NextTrigger aria-label={nextLabel} {...parts.nextTrigger} asChild>
        <Button variant="ghost" icon={nextIcon} />
      </ComponentParts.NextTrigger>
    </ComponentParts.Root>
  )
}, ComponentParts)
