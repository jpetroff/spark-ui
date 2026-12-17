'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Tabs as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Tabs. Subcomponents remain available as Tabs.Root, etc. */
export interface TabsProps {
  /** Accessible name for the tab list. */
  label: string
  /**
   * Unique values, trigger labels and corresponding panel content. `icon` renders in the shared
   * icon slot; `iconOnly` hides the label visually (it stays the tab's accessible name and tooltip)
   * and makes the tab square.
   */
  items: {
    value: string
    label: string
    content: ReactNode
    disabled?: boolean
    icon?: ReactNode
    iconOnly?: boolean
  }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, onValueChange, orientation (horizontal by default) and activationMode. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Tab list props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children' | 'aria-label'>
    /** Props shared by tabs; values and disabled states come from items. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'value' | 'disabled'>
    /** Panel props; value is supplied by each item. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children' | 'value'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tabs
 * @example
 * <Tabs label="Settings" items={[{ value: "account", label: "Account", content: "Account settings" }]} parts={{ root: { defaultValue: "account" } }} />
 */
export const Tabs = Object.assign(function Tabs({ label, items, parts = {} }: TabsProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.List {...parts.list} aria-label={label}>
        {items.map((item) => {
          const iconOnly = !!item.iconOnly && item.icon != null
          return (
            <ComponentParts.Trigger
              data-combo={iconOnly ? 'block square' : 'block'}
              {...parts.trigger}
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
            </ComponentParts.Trigger>
          )
        })}
      </ComponentParts.List>
      {items.map((item) => (
        <ComponentParts.Content {...parts.content} key={item.value} value={item.value}>
          {item.content}
        </ComponentParts.Content>
      ))}
    </ComponentParts.Root>
  )
}, ComponentParts)
