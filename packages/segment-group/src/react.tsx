'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { SegmentGroup as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled SegmentGroup. Subcomponents remain available as SegmentGroup.Root, etc. */
export interface SegmentGroupProps {
  /**
   * Unique values with display labels and optional disabled states. `icon` renders in the shared
   * icon slot; `iconOnly` hides the label visually (it stays the option's accessible name and
   * tooltip) and makes the segment square.
   */
  items: {
    value: string
    label: string
    disabled?: boolean
    icon?: ReactNode
    iconOnly?: boolean
  }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, onValueChange, disabled, name and orientation (horizontal by default). */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Visual selection control. */
    itemControl?: Omit<ComponentProps<typeof ComponentParts.ItemControl>, 'children'>
    /** Item text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Native inputs; preserve for form submission. */
    itemHiddenInput?: Omit<ComponentProps<typeof ComponentParts.ItemHiddenInput>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/segment-group
 * @example
 * <Fieldset legend="Plan"><SegmentGroup items={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} parts={{ root: { defaultValue: "free" } }} /></Fieldset>
 */
export const SegmentGroup = Object.assign(function SegmentGroup({
  items,
  parts = {},
}: SegmentGroupProps) {
  return (
    <ComponentParts.Root orientation="horizontal" {...parts.root}>
      {items.map((item) => {
        const iconOnly = !!item.iconOnly && item.icon != null
        return (
          <ComponentParts.Item
            data-combo={iconOnly ? 'block square' : 'block'}
            {...parts.item}
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            data-icon-only={iconOnly ? '' : undefined}
            title={iconOnly ? item.label : undefined}
          >
            <ComponentParts.ItemControl {...parts.itemControl} />
            {item.icon != null && (
              <span data-slot="icon" data-combo="leading" aria-hidden="true">
                {item.icon}
              </span>
            )}
            {iconOnly ? (
              <ComponentParts.ItemText
                {...parts.itemText}
                className={['spark-visually-hidden', parts.itemText?.className]
                  .filter(Boolean)
                  .join(' ')}
              >
                {item.label}
              </ComponentParts.ItemText>
            ) : (
              <span data-combo="mid">
                <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
              </span>
            )}
            <ComponentParts.ItemHiddenInput {...parts.itemHiddenInput} />
          </ComponentParts.Item>
        )
      })}
    </ComponentParts.Root>
  )
}, ComponentParts)
