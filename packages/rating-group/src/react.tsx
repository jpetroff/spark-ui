'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { RatingGroup as ComponentParts } from './react/ark/index.ts'
import { IconStarFilled } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled RatingGroup. Subcomponents remain available as RatingGroup.Root, etc. */
export interface RatingGroupProps {
  /** Visible label for the rating. */
  label: ReactNode
  /**
   * Content of each rating item, usually an icon element. Defaults to the Tabler `star-filled` icon.
   * It renders twice, a track layer and a fill layer the theme colors and clips for half values.
   */
  icon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** count, value/defaultValue, allowHalf, onValueChange, readOnly, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row of items. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by items; the index comes from the rating count. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'index'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/rating-group
 * @example
 * <RatingGroup label="Rate this recipe" parts={{ root: { count: 5, defaultValue: 3 } }} />
 */
export const RatingGroup = Object.assign(function RatingGroup({
  label,
  icon = <IconStarFilled />,
  parts = {},
}: RatingGroupProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Context>
          {(rating) =>
            rating.items.map((index) => (
              <ComponentParts.Item {...parts.item} key={index} index={index}>
                <span data-slot="rating-icon" aria-hidden="true">
                  <span data-layer="track">{icon}</span>
                  <span data-layer="fill">{icon}</span>
                </span>
              </ComponentParts.Item>
            ))
          }
        </ComponentParts.Context>
      </ComponentParts.Control>
      <ComponentParts.HiddenInput {...parts.hiddenInput} />
    </ComponentParts.Root>
  )
}, ComponentParts)
