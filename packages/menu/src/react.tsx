'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Menu as ComponentParts } from './react/ark/index.ts'
import { ListItem, type ListItemData, type ListItemProps } from '@spark/list-item/react.tsx'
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
   * Action values are reported through parts.root.onSelect. Each item renders as a ListItem: `icon`
   * sits in the same column as the trigger icon, `description` adds a second line, and `shortcut`
   * and `endIcon` go to the end of the row. Give an item `checked` to make it a checkbox item with
   * a leading checkbox mark; changes are reported through `onCheckedChange`.
   */
  items: ({ value: string; label: string; disabled?: boolean; checked?: boolean } & ListItemData)[]
  /** Called when a checkbox item (one with `checked`) is toggled. */
  onCheckedChange?: (value: string, checked: boolean) => void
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
    item?: Omit<
      ComponentProps<typeof ComponentParts.Item>,
      'children' | 'value' | 'disabled' | 'valueText' | 'asChild'
    >
    /** Props shared by checkbox items; checked state comes from items. */
    checkboxItem?: Omit<
      ComponentProps<typeof ComponentParts.CheckboxItem>,
      'children' | 'value' | 'disabled' | 'valueText' | 'asChild' | 'checked' | 'onCheckedChange'
    >
    /** Row layout props shared by every item; content comes from items. */
    listItem?: Omit<
      ListItemProps,
      'label' | 'description' | 'icon' | 'endIcon' | 'shortcut' | 'checkbox' | 'indicator'
    >
    /** Action text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/menu
 * @example
 * <Menu trigger="Actions" items={[{ value: "edit", label: "Edit" }]} />
 * <Menu triggerIcon={<MoreIcon />} parts={{ trigger: { "aria-label": "More actions" } }} items={[{ value: "edit", label: "Edit", icon: <EditIcon />, shortcut: "⌘E" }]} />
 * <Menu trigger="View" items={[{ value: "grid", label: "Show grid", checked: grid }]} onCheckedChange={(value, checked) => setGrid(checked)} />
 */
export const Menu = Object.assign(function Menu({
  trigger,
  triggerIcon,
  items,
  onCheckedChange,
  parts = {},
}: MenuProps) {
  const iconOnly = (trigger == null || trigger === '') && triggerIcon != null
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger data-icon-only={iconOnly ? '' : undefined} {...parts.trigger}>
        <ListItem icon={triggerIcon} label={trigger} />
      </ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          {items.map((item) => {
            const row = (
              <ListItem
                {...parts.listItem}
                icon={item.icon}
                endIcon={item.endIcon}
                description={item.description}
                shortcut={item.shortcut}
                checkbox={item.checked !== undefined}
                label={
                  <ComponentParts.ItemText {...parts.itemText}>
                    {item.label}
                  </ComponentParts.ItemText>
                }
              />
            )
            return item.checked === undefined ? (
              <ComponentParts.Item
                {...parts.item}
                key={item.value}
                value={item.value}
                valueText={item.label}
                disabled={item.disabled}
                asChild
              >
                {row}
              </ComponentParts.Item>
            ) : (
              <ComponentParts.CheckboxItem
                {...parts.checkboxItem}
                key={item.value}
                value={item.value}
                valueText={item.label}
                disabled={item.disabled}
                checked={item.checked}
                onCheckedChange={(checked) => onCheckedChange?.(item.value, checked)}
                asChild
              >
                {row}
              </ComponentParts.CheckboxItem>
            )
          })}
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
