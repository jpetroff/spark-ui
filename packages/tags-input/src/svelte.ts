import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { TagsInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tags-input-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled TagsInput. Subcomponents remain available as TagsInput.Root, etc. */
export interface TagsInputProps {
  /** Visible label. */
  label: Snippet
  /** Input hint. */
  placeholder?: string
  /** Accessible name of the clear-all button. */
  clearLabel?: string
  /** Tag delete icon. Defaults to the Tabler `x` icon. */
  deleteIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, max, allowDuplicates, delimiter, editable, validate, onValueChange and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Box around the tags and input. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by tags. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'index' | 'value'>
    /** Props shared by tag chips. */
    itemPreview?: Omit<ComponentProps<typeof ComponentParts.ItemPreview>, 'children'>
    /** Props shared by tag text. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Props shared by tag delete buttons. */
    itemDeleteTrigger?: Omit<ComponentProps<typeof ComponentParts.ItemDeleteTrigger>, 'children'>
    /** Props shared by inline tag editors. */
    itemInput?: Omit<ComponentProps<typeof ComponentParts.ItemInput>, 'children'>
    /** New-tag input props. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children' | 'placeholder'>
    /** Clear-all button props. */
    clearTrigger?: Omit<ComponentProps<typeof ComponentParts.ClearTrigger>, 'children'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/tags-input-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tags-input
 * @example
 * <TagsInput parts={{ root: { defaultValue: ["design"] } }}>{#snippet label()}Topics{/snippet}</TagsInput>
 */
export const TagsInput = Object.assign(AssembledComponent, ComponentParts)
