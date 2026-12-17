'use client'

import './styles.css'

import { Fragment, isValidElement } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { Tooltip as ComponentParts } from './react/ark/index.ts'
import { cn } from '@spark/utils/spark-utils.ts'
export * from './react/ark/index.ts'

/** Editable assembled Tooltip. Subcomponents remain available as Tooltip.Root, etc. */
export interface TooltipProps {
  /** Tooltip text. Keep it short and non-interactive. */
  content: ReactNode
  /**
   * The trigger. An element, such as `<Button>` or your own component, renders as the trigger
   * itself and keeps all of its own look; it receives the trigger's props and ref, so it must
   * spread props onto one focusable element. Text renders as plain text in a native button.
   */
  children: ReactNode
  /** Renders the pointing arrow. */
  showArrow?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props, merged into the element given as children. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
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
 * <Tooltip content="Copy to clipboard"><Button icon={<CopyIcon />} aria-label="Copy" /></Tooltip>
 * <Tooltip content="Last synced 2 minutes ago">Synced</Tooltip>
 */
export const Tooltip = Object.assign(function Tooltip({
  content,
  children,
  showArrow = true,
  parts = {},
}: TooltipProps) {
  // An element becomes the trigger (asChild); anything else is text in a plain native button.
  const element = isValidElement(children) && children.type !== Fragment
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger
        {...parts.trigger}
        asChild={element}
        className={cn(!element && 'spark-text-trigger', parts.trigger?.className)}
      >
        {children}
      </ComponentParts.Trigger>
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
