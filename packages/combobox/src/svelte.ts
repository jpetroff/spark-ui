import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Combobox as ComponentParts } from './svelte/ark/index.ts'
import type { ListItemData, ListItemProps } from '@spark/list-item/svelte.ts'
import AssembledComponent from './svelte/combobox-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Combobox. Subcomponents remain available as Combobox.Root, etc. */
export interface ComboboxProps {
  /** Visible label. */
  label: Snippet
  /**
   * Options. The wrapper filters them by the typed text (case-insensitive substring) and builds the
   * list collection. Each option renders as a ListItem with optional `icon`, `description`,
   * `endIcon` and `shortcut`.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListItemData)[]
  /** Input hint. */
  placeholder?: string
  /** Shown when no option matches. */
  emptyText?: Snippet
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `x` icon. */
  clearIcon?: Snippet
  /** Accessible name of the open button. */
  triggerLabel?: string
  /** Open button content. Defaults to the Tabler `chevron-down` icon. */
  indicator?: Snippet
  /** Selected option marker. Defaults to the Tabler `check` icon. */
  itemIndicator?: Snippet
  /**
   * How options show that they are selected: the trailing `itemIndicator` (default), or a leading
   * checkbox mark, which suits multiple selection.
   */
  itemControl?: 'indicator' | 'checkbox'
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
 * Editable markup lives in ./svelte/combobox-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/combobox
 * @example
 * <Combobox items={[{ value: "fr", label: "France" }]}>{#snippet label()}Country{/snippet}</Combobox>
 */
export const Combobox = Object.assign(AssembledComponent, ComponentParts)
