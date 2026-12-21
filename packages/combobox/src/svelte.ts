import './styles.css'

import type { ListItemSection } from '@spark/list-item/svelte.ts'
import type { ComponentProps, Snippet } from 'svelte'
import { Combobox as ComponentParts } from './svelte/ark/index.ts'
import type { HTMLAttributes } from 'svelte/elements'
import AssembledComponent from './svelte/combobox-composition.svelte'
import type { Skeleton } from '@spark/skeleton/svelte.ts'
export * from './svelte/ark/index.ts'

/** Optional row content of an option, next to `value`, `label` and `disabled`. */
export interface ComboboxItemData extends ListItemSection {
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, rendered in the shared icon slot. */
  icon?: Snippet
  /** Trailing icon, before the selected marker. */
  endIcon?: Snippet
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
}

type SpanProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'>

/** Editable assembled Combobox. Subcomponents remain available as Combobox.Root, etc. */
export interface ComboboxProps {
  /**
   * Options. The wrapper filters them by the typed text (case-insensitive substring) and builds the
   * list collection. Each option is a `data-combo` row with optional `icon`, `description`,
   * `endIcon` and `shortcut`.
   * Set `group` on adjacent items for a section header or `dividerBefore` for a rule.
   */
  items: ({ value: string; label: string; disabled?: boolean } & ComboboxItemData)[]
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
  /**
   * Options are on their way, such as while a search request runs. The list shows `loadingCount`
   * placeholder rows after the options it already has instead of `emptyText`, assistive
   * technology hears "Loading results", and a selected value whose option has not arrived yet
   * holds its place in the input with a placeholder bar. The value is kept: its label fills the
   * input as soon as its option is in `items`.
   */
  loading?: boolean
  /** Placeholder rows while loading: about as many as the list usually shows. Default 4. */
  loadingCount?: number
  /** Read in place of a selected value whose option has not arrived yet. */
  loadingLabel?: string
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
    /** Every placeholder row while loading; `index` varies the text width per row. */
    skeleton?: Omit<ComponentProps<typeof Skeleton.Item>, 'index'>
  }
}

/**
 * Editable markup lives in ./svelte/combobox-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/combobox
 * @example
 * <Field>{#snippet label()}Country{/snippet}<Combobox items={[{ value: "fr", label: "France" }]} /></Field>
 * <Combobox loading={searching} items={results} parts={{ root: { onInputValueChange: search } }} />
 */
export const Combobox = Object.assign(AssembledComponent, ComponentParts)
