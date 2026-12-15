'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Collapsible as ComponentParts } from './react/ark/index.ts'
import { IconChevronDown } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Collapsible. Subcomponents remain available as Collapsible.Root, etc. */
export interface CollapsibleProps {
  /** Trigger label. */
  trigger: ReactNode
  /** Content revealed when open. */
  children?: ReactNode
  /** Open/closed marker after the trigger label. Defaults to the Tabler `chevron-down` icon. */
  indicator?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, disabled and lazyMount/unmountOnExit. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Toggle button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Open-state marker props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children'>
    /** Collapsible region props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/collapsible
 * @example
 * <Collapsible trigger="Advanced options">Retry failed jobs automatically.</Collapsible>
 */
export const Collapsible = Object.assign(function Collapsible({
  trigger,
  children,
  indicator = <IconChevronDown />,
  parts = {},
}: CollapsibleProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger data-combo="block" {...parts.trigger}>
        <span data-combo="mid">
          <span>{trigger}</span>
        </span>
        <span data-combo="trailing">
          <ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>
            {indicator}
          </ComponentParts.Indicator>
        </span>
      </ComponentParts.Trigger>
      <ComponentParts.Content {...parts.content}>{children}</ComponentParts.Content>
    </ComponentParts.Root>
  )
}, ComponentParts)
