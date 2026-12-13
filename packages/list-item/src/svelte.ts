import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import type { HTMLAttributes } from 'svelte/elements'
import type { ListItemChecked } from './common/anatomy.ts'
import ListItemRoot from './svelte/list-item-root.svelte'
import ListItemLeading from './svelte/list-item-leading.svelte'
import ListItemCheckbox from './svelte/list-item-checkbox.svelte'
import ListItemContent from './svelte/list-item-content.svelte'
import ListItemLabel from './svelte/list-item-label.svelte'
import ListItemDescription from './svelte/list-item-description.svelte'
import ListItemShortcut from './svelte/list-item-shortcut.svelte'
import ListItemTrailing from './svelte/list-item-trailing.svelte'
import AssembledComponent from './svelte/list-item-composition.svelte'
export type { ListItemChecked } from './common/anatomy.ts'
export type { ListItemCheckboxProps } from './svelte/list-item-checkbox.svelte'

/**
 * Optional row content shared by the items of Menu, Select, Combobox and Listbox. Spread it into
 * your item data next to `value` and `label`.
 */
export interface ListItemData {
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, rendered in the shared icon slot. */
  icon?: Snippet
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: Snippet
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
}

/** Editable assembled ListItem. Subcomponents remain available as ListItem.Root, etc. */
export interface ListItemProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** First line: text, or a snippet that renders the host's text part, such as Select.ItemText. */
  label?: string | Snippet
  /** Second line, clipped with an ellipsis. Its row grows by one line and keeps its padding. */
  description?: string | Snippet
  /** Leading icon, rendered in the shared icon slot. */
  icon?: Snippet
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: Snippet
  /** Keyboard shortcut chip. */
  shortcut?: string
  /** Show a checkbox mark before the icon. */
  checkbox?: boolean
  /** Static checkbox state. Leave it out to follow the host row's data-state. */
  checked?: ListItemChecked
  /** Host-owned trailing marker, such as Select.ItemIndicator or Select.Indicator. */
  indicator?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Row container; applied after the props passed to ListItem itself, classes combined. */
    root?: Omit<ComponentProps<typeof ListItemRoot>, 'children'>
    /** Leading column around the checkbox and icon. */
    leading?: Omit<ComponentProps<typeof ListItemLeading>, 'children'>
    /** Checkbox mark. */
    checkbox?: Omit<ComponentProps<typeof ListItemCheckbox>, 'checked'>
    /** Text column. */
    content?: Omit<ComponentProps<typeof ListItemContent>, 'children'>
    /** First line. */
    label?: Omit<ComponentProps<typeof ListItemLabel>, 'children'>
    /** Second line. */
    description?: Omit<ComponentProps<typeof ListItemDescription>, 'children'>
    /** Shortcut chip. */
    shortcut?: Omit<ComponentProps<typeof ListItemShortcut>, 'children'>
    /** Trailing column around the shortcut, end icon and indicator. */
    trailing?: Omit<ComponentProps<typeof ListItemTrailing>, 'children'>
  }
}

/**
 * Display-only row layout: [checkbox] [icon] label / description [shortcut] [end icon]
 * [indicator]. It has no behavior of its own; the host supplies it. In a dropdown, render it as
 * the host item with asChild so the row is one element; inside a native button, nest it.
 * Editable markup lives in ./svelte/list-item-composition.svelte.
 * @example
 * <ListItem label="Open" shortcut="⌘O">{#snippet icon()}<FileIcon />{/snippet}</ListItem>
 * <Select.Item {item}>{#snippet asChild(props)}<ListItem {...props()} label={item.label} />{/snippet}</Select.Item>
 */
export const ListItem = Object.assign(AssembledComponent, {
  Root: ListItemRoot,
  Leading: ListItemLeading,
  Checkbox: ListItemCheckbox,
  Content: ListItemContent,
  Label: ListItemLabel,
  Description: ListItemDescription,
  Shortcut: ListItemShortcut,
  Trailing: ListItemTrailing,
})
