'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Listbox as ComponentParts } from './react/ark/index.ts'
import { ListItem, type ListItemData, type ListItemProps } from '@spark/list-item/react.tsx'
import { IconCheck } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Listbox. Subcomponents remain available as Listbox.Root, etc. */
export interface ListboxProps {
  /** Visible label. */
  label: ReactNode
  /**
   * Options; this wrapper builds the list collection. Each option renders as a ListItem with
   * optional `icon`, `description`, `endIcon` and `shortcut`.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListItemData)[]
  /** Selected option marker. Defaults to the Tabler `check` icon. */
  itemIndicator?: ReactNode
  /**
   * How options show that they are selected: the trailing `itemIndicator` (default), or a leading
   * checkbox mark, which suits multiple selection.
   */
  itemControl?: 'indicator' | 'checkbox'
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, selectionMode, onValueChange, orientation, loopFocus and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'collection'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Listbox props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Props shared by options; item data comes from items. Merged onto each option's ListItem. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'item' | 'asChild'>
    /** Option row layout props shared by every option; content comes from items. */
    listItem?: Omit<
      ListItemProps,
      'label' | 'description' | 'icon' | 'endIcon' | 'shortcut' | 'checkbox' | 'indicator'
    >
    /** Option text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Selected option marker props. */
    itemIndicator?: Omit<ComponentProps<typeof ComponentParts.ItemIndicator>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/listbox
 * @example
 * <Listbox label="Plan" items={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} />
 */
export const Listbox = Object.assign(function Listbox({
  label,
  items,
  itemIndicator = <IconCheck />,
  itemControl = 'indicator',
  parts = {},
}: ListboxProps) {
  const collection = useMemo(() => createListCollection({ items }), [items])
  return (
    <ComponentParts.Root {...parts.root} collection={collection}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Content {...parts.content}>
        {collection.items.map((item) => (
          <ComponentParts.Item {...parts.item} key={item.value} item={item} asChild>
            <ListItem
              {...parts.listItem}
              icon={item.icon}
              endIcon={item.endIcon}
              description={item.description}
              shortcut={item.shortcut}
              checkbox={itemControl === 'checkbox'}
              label={
                <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
              }
              indicator={
                itemControl === 'checkbox' ? undefined : (
                  <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>
                    {itemIndicator}
                  </ComponentParts.ItemIndicator>
                )
              }
            />
          </ComponentParts.Item>
        ))}
      </ComponentParts.Content>
    </ComponentParts.Root>
  )
}, ComponentParts)
