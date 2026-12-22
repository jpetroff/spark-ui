'use client'

import './styles.css'

import { ListItem, type ListItemSection } from '@spark/list-item/react.tsx'
import type { ComponentProps, ReactNode } from 'react'
import { useMemo } from 'react'
import { createListCollection } from './react/ark/index.ts'
import { Select as ComponentParts } from './react/ark/index.ts'
import { Skeleton } from '@spark/skeleton/react.tsx'
import { IconCheck, IconChevronDown } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Optional row content of an option, next to `value`, `label` and `disabled`. */
export interface SelectItemData extends ListItemSection {
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, in the same column as the trigger `icon`. */
  icon?: ReactNode
  /** Trailing icon, before the selected marker. */
  endIcon?: ReactNode
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
}

type SpanProps = Omit<ComponentProps<'span'>, 'children'>

/** Editable assembled Select. Subcomponents remain available as Select.Root, etc. */
export interface SelectProps {
  /**
   * Unique values and labels; this wrapper builds a list collection for you. Each option is a
   * `data-combo` row: `icon` sits in the same column as the trigger `icon`, `description` adds a
   * second line, and `endIcon` and `shortcut` go to the end of the row.
   * Set `group` on adjacent items for a section header or `dividerBefore` for a rule.
   */
  items: ({ value: string; label: string; disabled?: boolean } & SelectItemData)[]
  /** Controlled selection. Use an empty string to clear, or an array with parts.root.multiple. Overrides parts.root.value. */
  value?: string | string[]
  /** Native select change. Read currentTarget.value or currentTarget.selectedOptions. */
  onChange?: ComponentProps<'select'>['onChange']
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
  /**
   * Options are on their way. The list shows `loadingCount` placeholder rows after the options it
   * already has, and a selected value whose option has not arrived yet shows a placeholder bar in
   * the trigger instead of the placeholder text. The value is kept: its label appears as soon
   * as its option is in `items`.
   */
  loading?: boolean
  /** Placeholder rows while loading: about as many as the list usually shows. Default 4. */
  loadingCount?: number
  /** Read in place of a selected value whose option has not arrived yet. */
  loadingLabel?: string
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, multiple, onValueChange, disabled, name and positioning. */
    root?: Omit<
      ComponentProps<typeof ComponentParts.Root>,
      'children' | 'collection' | 'nativeChange'
    >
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
    /** Shared option row props (a `data-combo="block"`); item data is supplied by the wrapper. */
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
    /** Native select for form submission and autofill. */
    hiddenSelect?: Omit<ComponentProps<typeof ComponentParts.HiddenSelect>, 'children'>
    /** Every placeholder row while loading; `index` varies the text width per row. */
    skeleton?: Omit<ComponentProps<typeof Skeleton.Item>, 'index'>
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
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/select
 * @example
 * <Field label="Framework"><Select items={[{ value: "react", label: "React" }, { value: "svelte", label: "Svelte" }]} /></Field>
 * <Field label="View"><Select icon={<EyeIcon />} items={[{ value: "grid", label: "Grid", icon: <GridIcon /> }]} /></Field>
 * <Field label="Tags"><Select itemControl="checkbox" parts={{ root: { multiple: true } }} items={[{ value: "a", label: "Alpha", description: "First tag" }]} /></Field>
 * <Field label="Owner"><Select loading={!users} items={users ?? []} parts={{ root: { defaultValue: [ownerId] } }} /></Field>
 */
export const Select = Object.assign(function Select({
  items,
  value,
  onChange,
  placeholder = 'Select an option',
  icon,
  indicator = <IconChevronDown />,
  itemIndicator = <IconCheck />,
  itemControl = 'indicator',
  loading = false,
  loadingCount = 4,
  loadingLabel = 'Loading options',
  parts = {},
}: SelectProps) {
  const collection = useMemo(() => createListCollection({ items }), [items])
  const selected = typeof value === 'string' ? (value === '' ? [] : [value]) : value
  const checkbox = itemControl === 'checkbox'
  /* Placeholder rows take the leading column when real rows have one. */
  const skeletonIcon = checkbox || present(icon) || items.some((item) => present(item.icon))
  return (
    <ComponentParts.Root
      {...parts.root}
      collection={collection}
      value={selected ?? parts.root?.value}
      nativeChange={value !== undefined || !!onChange}
    >
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Trigger data-combo="block" {...parts.trigger}>
          {present(icon) && (
            <span data-combo="leading">
              <span data-slot="icon" aria-hidden="true">
                {icon}
              </span>
            </span>
          )}
          <span data-combo="mid">
            <ComponentParts.Context>
              {(api) =>
                /* A value whose option has not loaded yet: hold its place instead of the placeholder. */
                loading && api.value.length > api.selectedItems.length ? (
                  <span data-value-pending="">
                    <Skeleton.Bar width={60} />
                    <span className="spark-visually-hidden">{loadingLabel}</span>
                  </span>
                ) : (
                  <ComponentParts.ValueText {...parts.valueText} placeholder={placeholder} />
                )
              }
            </ComponentParts.Context>
          </span>
          <span data-combo="trailing">
            <ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>
              {indicator}
            </ComponentParts.Indicator>
          </span>
        </ComponentParts.Trigger>
      </ComponentParts.Control>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content aria-busy={loading || undefined} {...parts.content}>
          <ComponentParts.List {...plainList} {...parts.list}>
            <ListItem.Groups host={ComponentParts} items={collection.items}>
              {(item) => (
                <ComponentParts.Item
                  data-combo="block"
                  {...parts.item}
                  key={item.value}
                  item={item}
                >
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
              )}
            </ListItem.Groups>
            {loading &&
              Array.from({ length: loadingCount }, (_, index) => (
                <Skeleton.Item key={index} index={index} icon={skeletonIcon} {...parts.skeleton} />
              ))}
          </ComponentParts.List>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
      <ComponentParts.HiddenSelect
        {...parts.hiddenSelect}
        onChange={(event) => {
          onChange?.(event)
          parts.hiddenSelect?.onChange?.(event)
        }}
      />
    </ComponentParts.Root>
  )
}, ComponentParts)
