import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Listbox as ComponentParts } from './svelte/ark/index.ts'
import type { ListItemData, ListItemProps } from '@spark/list-item/svelte.ts'
import AssembledComponent from './svelte/listbox-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Listbox. Subcomponents remain available as Listbox.Root, etc. */
export interface ListboxProps {
  /** Visible label. */
  label: Snippet
  /**
   * Options; this wrapper builds the list collection. Each option renders as a ListItem with
   * optional `icon`, `description`, `endIcon` and `shortcut`.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListItemData)[]
  /** Selected option marker. Defaults to the Tabler `check` icon. */
  itemIndicator?: Snippet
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
 * Editable markup lives in ./svelte/listbox-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/listbox
 * @example
 * <Listbox items={[{ value: "free", label: "Free" }]}>{#snippet label()}Plan{/snippet}</Listbox>
 */
export const Listbox = Object.assign(AssembledComponent, ComponentParts)
