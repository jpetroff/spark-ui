'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Combobox as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Combobox. Subcomponents remain available as Combobox.Root, etc. */
export interface ComboboxProps {
  /** Visible label. */
  label: ReactNode
  /**
   * Options. The wrapper filters them by the typed text (case-insensitive substring) and builds the
   * list collection. An item `icon` renders in the shared icon slot.
   */
  items: { value: string; label: string; disabled?: boolean; icon?: ReactNode }[]
  /** Input hint. */
  placeholder?: string
  /** Shown when no option matches. */
  emptyText?: ReactNode
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to a text cross. */
  clearIcon?: ReactNode
  /** Accessible name of the open button. */
  triggerLabel?: string
  /** Open button content. Defaults to a text caret. */
  indicator?: ReactNode
  /** Selected option marker. Defaults to a text check mark. */
  itemIndicator?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, multiple, onValueChange, onInputValueChange, openOnClick, allowCustomValue and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'collection'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Box around the input and buttons. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Text input props. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children' | 'placeholder'>
    /** Clear button props. */
    clearTrigger?: Omit<ComponentProps<typeof ComponentParts.ClearTrigger>, 'children'>
    /** Open button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props; preserve functional positioning rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Popup surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Listbox props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children'>
    /** Empty state props. */
    empty?: Omit<ComponentProps<typeof ComponentParts.Empty>, 'children'>
    /** Props shared by options; item data comes from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'item'>
    /** Option text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Selected option marker props. */
    itemIndicator?: Omit<ComponentProps<typeof ComponentParts.ItemIndicator>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/combobox
 * @example
 * <Combobox label="Country" items={[{ value: "fr", label: "France" }, { value: "de", label: "Germany" }]} />
 */
export const Combobox = Object.assign(function Combobox({
  label,
  items,
  placeholder = 'Search',
  emptyText = 'No results',
  clearLabel = 'Clear value',
  clearIcon = '×',
  triggerLabel = 'Show options',
  indicator = '▾',
  itemIndicator = '✓',
  parts = {},
}: ComboboxProps) {
  const [query, setQuery] = useState('')
  const collection = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return createListCollection({
      items: needle ? items.filter((item) => item.label.toLowerCase().includes(needle)) : items,
    })
  }, [items, query])
  return (
    <ComponentParts.Root
      {...parts.root}
      collection={collection}
      onInputValueChange={(details) => {
        setQuery(details.reason === 'input-change' ? details.inputValue : '')
        parts.root?.onInputValueChange?.(details)
      }}
    >
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Input {...parts.input} placeholder={placeholder} />
        <ComponentParts.ClearTrigger
          aria-label={clearLabel}
          title={clearLabel}
          {...parts.clearTrigger}
        >
          <span data-slot="icon" aria-hidden="true">
            {clearIcon}
          </span>
        </ComponentParts.ClearTrigger>
        <ComponentParts.Trigger aria-label={triggerLabel} {...parts.trigger}>
          <span data-slot="icon" aria-hidden="true">
            {indicator}
          </span>
        </ComponentParts.Trigger>
      </ComponentParts.Control>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          <ComponentParts.Empty {...parts.empty}>{emptyText}</ComponentParts.Empty>
          <ComponentParts.List {...parts.list}>
            {collection.items.map((item) => (
              <ComponentParts.Item {...parts.item} key={item.value} item={item}>
                {item.icon != null && (
                  <span data-slot="icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <ComponentParts.ItemText {...parts.itemText}>{item.label}</ComponentParts.ItemText>
                <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>
                  {itemIndicator}
                </ComponentParts.ItemIndicator>
              </ComponentParts.Item>
            ))}
          </ComponentParts.List>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
