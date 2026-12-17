'use client'

import './styles.css'

import { Fragment, isValidElement } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { FloatingPanel as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { cn } from '@spark/utils/spark-utils.ts'
export * from './react/ark/index.ts'

/** Editable assembled FloatingPanel. Subcomponents remain available as FloatingPanel.Root, etc. */
export interface FloatingPanelProps {
  /** Accessible panel title. */
  title: ReactNode
  /**
   * What opens the panel. An element, such as `<Button>` or your own component, renders as the
   * trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it
   * must spread props onto one focusable element. Text renders as plain text in a native button.
   */
  trigger: ReactNode
  /** Label of the close Button (variant="ghost", size="sm") in the header; defaults to Close. */
  closeLabel?: ReactNode
  /** Panel body content. */
  children?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Open/defaultOpen, defaultPosition, defaultSize, stage and callbacks. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props, merged into the element given as `trigger`. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
    /** Floating positioning props. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Panel surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Draggable header props. */
    dragTrigger?: Omit<ComponentProps<typeof ComponentParts.DragTrigger>, 'children'>
    /** Header layout props. */
    header?: Omit<ComponentProps<typeof ComponentParts.Header>, 'children'>
    /** Accessible title props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Window control group props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Close trigger props, merged into its Button. */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children' | 'asChild'>
    /** Body layout props. */
    body?: Omit<ComponentProps<typeof ComponentParts.Body>, 'children'>
    /** Bottom-right resize handle props. */
    resizeTrigger?: Omit<ComponentProps<typeof ComponentParts.ResizeTrigger>, 'children' | 'axis'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/floating-panel
 * @example
 * <FloatingPanel title="Notes" trigger={<Button variant="outline">Open notes</Button>}>Drag this panel by its header.</FloatingPanel>
 */
export const FloatingPanel = Object.assign(function FloatingPanel({
  title,
  trigger,
  closeLabel = 'Close',
  children,
  parts = {},
}: FloatingPanelProps) {
  // An element becomes the trigger (asChild); anything else is text in a plain native button.
  const element = isValidElement(trigger) && trigger.type !== Fragment
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger
        {...parts.trigger}
        asChild={element}
        className={cn(!element && 'spark-text-trigger', parts.trigger?.className)}
      >
        {trigger}
      </ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          <ComponentParts.DragTrigger {...parts.dragTrigger}>
            <ComponentParts.Header {...parts.header}>
              <ComponentParts.Title {...parts.title}>{title}</ComponentParts.Title>
              <ComponentParts.Control {...parts.control}>
                <ComponentParts.CloseTrigger {...parts.closeTrigger} asChild>
                  <Button variant="ghost" size="sm">
                    {closeLabel}
                  </Button>
                </ComponentParts.CloseTrigger>
              </ComponentParts.Control>
            </ComponentParts.Header>
          </ComponentParts.DragTrigger>
          <ComponentParts.Body {...parts.body}>{children}</ComponentParts.Body>
          <ComponentParts.ResizeTrigger {...parts.resizeTrigger} axis="se" />
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
