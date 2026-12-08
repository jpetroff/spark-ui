'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Tooltip as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Tooltip. Subcomponents remain available as Tooltip.Root, etc. */
export interface TooltipProps {
  /** Tooltip text. Keep it short and non-interactive. */
  content: ReactNode
  /** Trigger content. The trigger renders a button; pass parts.trigger.asChild to use your own. */
  children: ReactNode
  /** Renders the pointing arrow. */
  showArrow?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props; preserve functional positioning rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Arrow props. */
    arrow?: Omit<ComponentProps<typeof ComponentParts.Arrow>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tooltip
 * @example
 * <Tooltip content="Copy to clipboard">Copy</Tooltip>
 */
export const Tooltip = Object.assign(function Tooltip({
  content,
  children,
  showArrow = true,
  parts = {},
}: TooltipProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger {...parts.trigger}>{children}</ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          {showArrow && (
            <ComponentParts.Arrow {...parts.arrow}>
              <ComponentParts.ArrowTip />
            </ComponentParts.Arrow>
          )}
          {content}
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
