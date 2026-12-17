'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Combobox as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconCheck, IconChevronDown, IconX } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Optional row content of an option, next to `value`, `label` and `disabled`. */
export interface ComboboxItemData {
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

/** Editable assembled Combobox. Subcomponents remain available as Combobox.Root, etc. */
export interface ComboboxProps {
  /**
   * Options. The wrapper filters them by the typed text (case-insensitive substring) and builds the
   * list collection. Each option is a `data-combo` row with optional `icon`, `description`,
   * `endIcon` and `shortcut`.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ComboboxItemData)[]
  /** Input hint. */
  placeholder?: string
  /** Shown when no option matches. */
  emptyText?: ReactNode
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `x` icon. */
  clearIcon?: ReactNode
  /** Accessible name of the open button. */
  triggerLabel?: string
  /** Open button content. Defaults to the Tabler `chevron-down` icon. */
  indicator?: ReactNode
  /** Selected option marker. Defaults to the Tabler `check` icon. */
  itemIndicator?: ReactNode
  /**
   * How options show that they are selected: the trailing `itemIndicator` (default), or a leading
   * checkbox mark, which suits multiple selection.
   */
  itemControl?: 'indicator' | 'checkbox'
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, multiple, onValueChange, onInputValueChange, openOnClick, allowCustomValue and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'collection'>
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

/**
 * Content is the labelled listbox. zag also labels the role-less List inside it, which makes
 * List a disallowed listbox child for assistive tech (axe aria-required-children). null
 * overrides that attribute in mergeProps, and React then omits it.
 */
const unlabelledList = { 'aria-labelledby': null } as unknown as ComponentProps<
  typeof ComponentParts.List
>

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
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/combobox
 * @example
 * <Field label="Country"><Combobox items={[{ value: "fr", label: "France" }, { value: "de", label: "Germany" }]} /></Field>
 */
export const Combobox = Object.assign(function Combobox({
  items,
  placeholder = 'Search',
  emptyText = 'No results',
  clearLabel = 'Clear value',
  clearIcon = <IconX />,
  triggerLabel = 'Show options',
  indicator = <IconChevronDown />,
  itemIndicator = <IconCheck />,
  itemControl = 'indicator',
  parts = {},
}: ComboboxProps) {
  const [query, setQuery] = useState('')
  const collection = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return createListCollection({
      items: needle ? items.filter((item) => item.label.toLowerCase().includes(needle)) : items,
    })
  }, [items, query])
  const checkbox = itemControl === 'checkbox'
  return (
    <ComponentParts.Root
      {...parts.root}
      collection={collection}
      onInputValueChange={(details) => {
        setQuery(details.reason === 'input-change' ? details.inputValue : '')
        parts.root?.onInputValueChange?.(details)
      }}
    >
      <ComponentParts.Control {...parts.control}>
        {/* TODO(combo): the input with inline buttons is not a combo row yet. */}
        <ComponentParts.Input {...parts.input} placeholder={placeholder} />
        <ComponentParts.ClearTrigger
          aria-label={clearLabel}
          title={clearLabel}
          {...parts.clearTrigger}
          asChild
        >
          <Button.Root variant="inline" backdrop data-icon-only="">
            <span data-slot="icon" aria-hidden="true">
              {clearIcon}
            </span>
          </Button.Root>
        </ComponentParts.ClearTrigger>
        <ComponentParts.Trigger aria-label={triggerLabel} {...parts.trigger} asChild>
          <Button.Root variant="inline" backdrop data-icon-only="">
            <span data-slot="icon" aria-hidden="true">
              {indicator}
            </span>
          </Button.Root>
        </ComponentParts.Trigger>
      </ComponentParts.Control>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          <ComponentParts.Empty {...parts.empty}>{emptyText}</ComponentParts.Empty>
          <ComponentParts.List {...unlabelledList} {...parts.list}>
            {collection.items.map((item) => (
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
                  <ComponentParts.ItemText {...parts.itemText}>
                    {item.label}
                  </ComponentParts.ItemText>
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
            ))}
          </ComponentParts.List>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
