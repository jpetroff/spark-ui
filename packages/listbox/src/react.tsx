'use client'

import './styles.css'

import { ListItem, type ListItemSection } from '@spark/list-item/react.tsx'
import type { ComponentProps, ReactNode } from 'react'
import { useMemo } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Listbox as ComponentParts } from './react/ark/index.ts'
import { IconCheck } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Optional row content of an option, next to `value`, `label` and `disabled`. */
export interface ListboxItemData extends ListItemSection {
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, rendered in the shared icon slot. */
  icon?: ReactNode
  /** Trailing icon, before the selected marker. */
  endIcon?: ReactNode
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
}

type SpanProps = Omit<ComponentProps<'span'>, 'children'>

/** Editable assembled Listbox. Subcomponents remain available as Listbox.Root, etc. */
export interface ListboxProps {
  /**
   * Options; this wrapper builds the list collection. Each option is a `data-combo` row with
   * optional `icon`, `description`, `endIcon` and `shortcut`.
   * Set `group` on adjacent items for a section header or `dividerBefore` for a rule.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListboxItemData)[]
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
    /** Listbox props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Shared option row props (a `data-combo="block"`); item data comes from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'item'>
    /** Leading slot of every option: checkbox mark and icon. */
    leading?: SpanProps
    /** Text column of every option: ItemText and the description line. */
    mid?: SpanProps
    /** Trailing slot of every option: shortcut, end icon and selected marker. */
    trailing?: SpanProps
    /** Option text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Selected option marker props. */
    itemIndicator?: Omit<ComponentProps<typeof ComponentParts.ItemIndicator>, 'children'>
  }
}

const present = (node: ReactNode) => node != null && node !== false && node !== ''

/** Decorative checkbox mark; drawn by the shared checkmark (base.css), it follows the data-state of its option. */
function Checkmark() {
  return (
    <span data-slot="checkmark" aria-hidden="true">
      <span data-slot="checkmark-box">
        <svg viewBox="0 0 16 16" data-mark="check" focusable="false">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
        <svg viewBox="0 0 16 16" data-mark="indeterminate" focusable="false">
          <path d="M4 8h8" />
        </svg>
      </span>
    </span>
  )
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/listbox
 * @example
 * <Field label="Plan"><Listbox items={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} /></Field>
 */
export const Listbox = Object.assign(function Listbox({
  items,
  itemIndicator = <IconCheck />,
  itemControl = 'indicator',
  parts = {},
}: ListboxProps) {
  const collection = useMemo(() => createListCollection({ items }), [items])
  const checkbox = itemControl === 'checkbox'
  return (
    <ComponentParts.Root {...parts.root} collection={collection}>
      <ComponentParts.Content {...parts.content}>
        <ListItem.Groups host={ComponentParts} items={collection.items}>
          {(item) => (
            <ComponentParts.Item data-combo="block" {...parts.item} key={item.value} item={item}>
              {(checkbox || present(item.icon)) && (
                <span data-combo="leading" {...parts.leading}>
                  {checkbox && <Checkmark />}
                  {present(item.icon) && (
                    <span data-slot="icon" aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                </span>
              )}
              <span data-combo={item.description ? 'mid multiline' : 'mid'} {...parts.mid}>
                <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
                {item.description && <span>{item.description}</span>}
              </span>
              {(item.shortcut || present(item.endIcon) || !checkbox) && (
                <span data-combo="trailing" {...parts.trailing}>
                  {item.shortcut && <kbd>{item.shortcut}</kbd>}
                  {present(item.endIcon) && (
                    <span data-slot="icon" aria-hidden="true">
                      {item.endIcon}
                    </span>
                  )}
                  {!checkbox && (
                    <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>
                      {itemIndicator}
                    </ComponentParts.ItemIndicator>
                  )}
                </span>
              )}
            </ComponentParts.Item>
          )}
        </ListItem.Groups>
      </ComponentParts.Content>
    </ComponentParts.Root>
  )
}, ComponentParts)
