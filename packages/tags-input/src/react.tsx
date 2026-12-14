'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { TagsInput as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconX } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled TagsInput. Subcomponents remain available as TagsInput.Root, etc. */
export interface TagsInputProps {
  /** Visible label. */
  label: ReactNode
  /** Input hint. */
  placeholder?: string
  /** Accessible name of the clear-all button. */
  clearLabel?: string
  /** Tag delete icon. Defaults to the Tabler `x` icon. */
  deleteIcon?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tags-input
 * @example
 * <TagsInput label="Topics" parts={{ root: { defaultValue: ["design", "react"] } }} />
 */
export const TagsInput = Object.assign(function TagsInput({
  label,
  placeholder = 'Add tag',
  clearLabel = 'Clear all',
  deleteIcon = <IconX />,
  parts = {},
}: TagsInputProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Context>
          {(tags) =>
            tags.value.map((value, index) => (
              <ComponentParts.Item {...parts.item} key={index} index={index} value={value}>
                <ComponentParts.ItemPreview {...parts.itemPreview}>
                  <ComponentParts.ItemText {...parts.itemText}>{value}</ComponentParts.ItemText>
                  <ComponentParts.ItemDeleteTrigger {...parts.itemDeleteTrigger} asChild>
                    <Button.Root variant="inline" data-icon-only="">
                      <span data-slot="icon" aria-hidden="true">
                        {deleteIcon}
                      </span>
                    </Button.Root>
                  </ComponentParts.ItemDeleteTrigger>
                </ComponentParts.ItemPreview>
                <ComponentParts.ItemInput {...parts.itemInput} />
              </ComponentParts.Item>
            ))
          }
        </ComponentParts.Context>
        <ComponentParts.Input {...parts.input} placeholder={placeholder} />
        <ComponentParts.ClearTrigger
          aria-label={clearLabel}
          title={clearLabel}
          {...parts.clearTrigger}
          asChild
        >
          <Button.Root variant="inline" backdrop data-icon-only="">
            <span data-slot="icon" aria-hidden="true">
              {deleteIcon}
            </span>
          </Button.Root>
        </ComponentParts.ClearTrigger>
      </ComponentParts.Control>
      <ComponentParts.HiddenInput {...parts.hiddenInput} />
    </ComponentParts.Root>
  )
}, ComponentParts)
