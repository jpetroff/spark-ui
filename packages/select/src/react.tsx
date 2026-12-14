'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Select as ComponentParts } from './react/ark/index.ts'
import { ListItem, type ListItemData, type ListItemProps } from '@spark/list-item/react.tsx'
import { IconCheck, IconChevronDown } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Select. Subcomponents remain available as Select.Root, etc. */
export interface SelectProps {
  /** Associated label. */
  label: ReactNode
  /**
   * Unique values and labels; this wrapper builds a list collection for you. Each option renders
   * as a ListItem: `icon` sits in the same column as the trigger `icon`, `description` adds a
   * second line, and `endIcon` and `shortcut` go to the end of the row.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListItemData)[]
  /** Displayed before a value is selected. */
  placeholder?: string
  /** Leading trigger icon, rendered in the shared icon slot. */
  icon?: ReactNode
  /** Dropdown caret content. Defaults to the Tabler `chevron-down` icon; pass an icon element to replace it. */
  indicator?: ReactNode
  /** Selected option marker content. Defaults to the Tabler `check` icon. */
  itemIndicator?: ReactNode
  /**
   * How options show that they are selected: the trailing `itemIndicator` (default), or a leading
   * checkbox mark, which suits `parts.root.multiple`.
   */
  itemControl?: 'indicator' | 'checkbox'
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, multiple, onValueChange, disabled, name and positioning. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'collection'>
    /** Associated label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Control layout props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Select trigger button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Selected value text props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children' | 'placeholder'>
    /** Dropdown indicator props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children'>
    /** Positioning wrapper props. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Popup surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Listbox props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children'>
    /** Shared item props; item data is supplied by the wrapper. Merged onto each option's ListItem. */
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
    /** Native select for form submission and autofill. */
    hiddenSelect?: Omit<ComponentProps<typeof ComponentParts.HiddenSelect>, 'children'>
  }
}

/**
 * Content is the labelled, focusable listbox. zag also labels the role-less List inside it and
 * makes it a second tab stop, so List becomes a disallowed listbox child for assistive tech
 * (axe aria-required-children). null overrides those attributes in mergeProps, and React then
 * omits them.
 */
const plainList = { 'aria-labelledby': null, tabIndex: null } as unknown as ComponentProps<
  typeof ComponentParts.List
>

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/select
 * @example
 * <Select label="Framework" items={[{ value: "react", label: "React" }, { value: "svelte", label: "Svelte" }]} />
 * <Select label="View" icon={<EyeIcon />} items={[{ value: "grid", label: "Grid", icon: <GridIcon /> }]} />
 * <Select label="Tags" itemControl="checkbox" parts={{ root: { multiple: true } }} items={[{ value: "a", label: "Alpha", description: "First tag" }]} />
 */
export const Select = Object.assign(function Select({
  label,
  items,
  placeholder = 'Select an option',
  icon,
  indicator = <IconChevronDown />,
  itemIndicator = <IconCheck />,
  itemControl = 'indicator',
  parts = {},
}: SelectProps) {
  const collection = useMemo(() => createListCollection({ items }), [items])
  return (
    <ComponentParts.Root {...parts.root} collection={collection}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Trigger {...parts.trigger}>
          <ListItem
            icon={icon}
            label={<ComponentParts.ValueText {...parts.valueText} placeholder={placeholder} />}
            indicator={
              <ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>
                {indicator}
              </ComponentParts.Indicator>
            }
          />
        </ComponentParts.Trigger>
      </ComponentParts.Control>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          <ComponentParts.List {...plainList} {...parts.list}>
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
                    <ComponentParts.ItemText {...parts.itemText}>
                      {item.label}
                    </ComponentParts.ItemText>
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
          </ComponentParts.List>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
      <ComponentParts.HiddenSelect {...parts.hiddenSelect} />
    </ComponentParts.Root>
  )
}, ComponentParts)
