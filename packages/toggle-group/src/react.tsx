'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { ToggleGroup as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled ToggleGroup. Subcomponents remain available as ToggleGroup.Root, etc. */
export interface ToggleGroupProps {
  /** Accessible name for the group. */
  label: string
  /**
   * Unique values and labels. `icon` renders in the shared icon slot; `iconOnly` hides the label
   * visually (it stays the accessible name and tooltip) and makes the item square.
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
    /** value/defaultValue, multiple, deselectable, onValueChange, orientation and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'aria-label'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/toggle-group
 * @example
 * <ToggleGroup label="Text alignment" items={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }]} />
 */
export const ToggleGroup = Object.assign(function ToggleGroup({
  label,
  items,
  parts = {},
}: ToggleGroupProps) {
  return (
    <ComponentParts.Root {...parts.root} aria-label={label}>
      {items.map((item) => {
        const iconOnly = item.iconOnly && item.icon != null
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
            {item.icon != null && (
              <span data-slot="icon" data-combo="leading" aria-hidden="true">
                {item.icon}
              </span>
            )}
            {iconOnly ? (
              <span className="spark-visually-hidden">{item.label}</span>
            ) : (
              <span data-combo="mid">
                <span>{item.label}</span>
              </span>
            )}
          </ComponentParts.Item>
        )
      })}
    </ComponentParts.Root>
  )
}, ComponentParts)
