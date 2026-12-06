'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Menu as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Menu. Subcomponents remain available as Menu.Root, etc. */
export interface MenuProps {
  /**
   * Trigger label. Leave it out with `triggerIcon` for a square icon-only trigger; then pass
   * parts.trigger['aria-label'].
   */
  trigger?: ReactNode
  /** Leading trigger icon, rendered in the shared icon slot. */
  triggerIcon?: ReactNode
  /**
   * Action values are reported through parts.root.onSelect. An item `icon` renders in the shared
   * icon slot, in the same column as the trigger icon.
   */
  items: { value: string; label: string; disabled?: boolean; icon?: ReactNode }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Open/defaultOpen, onSelect, positioning and dismissal options. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Button props and optional asChild composition. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Menu surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Props shared by actions; values and disabled states come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Action text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/menu
 * @example
 * <Menu trigger="Actions" items={[{ value: "edit", label: "Edit" }]} />
 * <Menu triggerIcon={<MoreIcon />} parts={{ trigger: { "aria-label": "More actions" } }} items={[{ value: "edit", label: "Edit", icon: <EditIcon /> }]} />
 */
export const Menu = Object.assign(function Menu({
  trigger,
  triggerIcon,
  items,
  parts = {},
}: MenuProps) {
  const iconOnly = (trigger == null || trigger === '') && triggerIcon != null
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger data-icon-only={iconOnly ? '' : undefined} {...parts.trigger}>
        {triggerIcon != null && (
          <span data-slot="icon" aria-hidden="true">
            {triggerIcon}
          </span>
        )}
        {trigger}
      </ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          {items.map((item) => (
            <ComponentParts.Item
              {...parts.item}
              key={item.value}
              value={item.value}
              disabled={item.disabled}
            >
              {item.icon != null && (
                <span data-slot="icon" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
            </ComponentParts.Item>
          ))}
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
