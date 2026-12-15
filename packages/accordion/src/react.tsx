'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Accordion as ComponentParts } from './react/ark/index.ts'
import { IconChevronDown } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Accordion. Subcomponents remain available as Accordion.Root, etc. */
export interface AccordionProps {
  /** Unique values, trigger labels and panel content. `icon` renders in the shared icon slot. */
  items: {
    value: string
    label: string
    content: ReactNode
    disabled?: boolean
    icon?: ReactNode
  }[]
  /** Open/closed marker beside each trigger label. Defaults to the Tabler `chevron-down` icon. */
  indicator?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, multiple, collapsible, onValueChange and orientation. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Props shared by items; value and disabled come from items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Heading button props. */
    itemTrigger?: Omit<ComponentProps<typeof ComponentParts.ItemTrigger>, 'children'>
    /** Open-state marker props. */
    itemIndicator?: Omit<ComponentProps<typeof ComponentParts.ItemIndicator>, 'children'>
    /** Collapsible panel props. */
    itemContent?: Omit<ComponentProps<typeof ComponentParts.ItemContent>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/accordion
 * @example
 * <Accordion items={[{ value: "shipping", label: "Shipping", content: "Ships in 2 days." }]} parts={{ root: { defaultValue: ["shipping"] } }} />
 */
export const Accordion = Object.assign(function Accordion({
  items,
  indicator = <IconChevronDown />,
  parts = {},
}: AccordionProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      {items.map((item) => (
        <ComponentParts.Item
          {...parts.item}
          key={item.value}
          value={item.value}
          disabled={item.disabled}
        >
          <ComponentParts.ItemTrigger data-combo="block" {...parts.itemTrigger}>
            {item.icon != null && (
              <span data-combo="leading">
                <span data-slot="icon" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
            )}
            <span data-combo="mid">
              <span>{item.label}</span>
            </span>
            <span data-combo="trailing">
              <ComponentParts.ItemIndicator aria-hidden="true" {...parts.itemIndicator}>
                {indicator}
              </ComponentParts.ItemIndicator>
            </span>
          </ComponentParts.ItemTrigger>
          <ComponentParts.ItemContent {...parts.itemContent}>
            {item.content}
          </ComponentParts.ItemContent>
        </ComponentParts.Item>
      ))}
    </ComponentParts.Root>
  )
}, ComponentParts)
