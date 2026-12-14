import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Select as ComponentParts } from './svelte/ark/index.ts'
import type { ListItemData, ListItemProps } from '@spark/list-item/svelte.ts'
import AssembledComponent from './svelte/select-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Select. Subcomponents remain available as Select.Root, etc. */
export interface SelectProps {
  /** Associated label. */
  label: Snippet
  /**
   * Unique values and labels; this wrapper builds a list collection for you. Each option renders
   * as a ListItem: `icon` sits in the same column as the trigger `icon`, `description` adds a
   * second line, and `endIcon` and `shortcut` go to the end of the row.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ListItemData)[]
  /** Displayed before a value is selected. */
  placeholder?: string
  /** Leading trigger icon, rendered in the shared icon slot. */
  icon?: Snippet
  /** Dropdown caret content. Defaults to the Tabler `chevron-down` icon; pass an icon snippet to replace it. */
  indicator?: Snippet
  /** Selected option marker content. Defaults to the Tabler `check` icon. */
  itemIndicator?: Snippet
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
 * Editable markup lives in ./svelte/select-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/select
 * @example
 * <Select items={[{ value: "react", label: "React" }]}>{#snippet label()}Framework{/snippet}</Select>
 */
export const Select = Object.assign(AssembledComponent, ComponentParts)
