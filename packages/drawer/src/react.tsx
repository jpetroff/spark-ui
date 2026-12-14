'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Drawer as ComponentParts } from './react/ark/index.ts'
import { IconX } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Drawer. Subcomponents remain available as Drawer.Root, etc. */
export interface DrawerProps {
  /** Required accessible title. */
  title: ReactNode
  /** Optional accessible description. */
  description?: ReactNode
  /** Trigger content. */
  trigger?: ReactNode
  /** Body content after the description. */
  children?: ReactNode
  /** Accessible name of the close button. */
  closeLabel?: string
  /** Close button icon. Defaults to the Tabler `x` icon. */
  closeIcon?: ReactNode
  /** Renders the drag handle at the leading edge. */
  showGrabber?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, swipeDirection, snapPoints, modal and closeOnInteractOutside. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Scrim props. */
    backdrop?: Omit<ComponentProps<typeof ComponentParts.Backdrop>, 'children'>
    /** Fixed positioning wrapper; preserve functional layout rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Panel props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Drag handle props. */
    grabber?: Omit<ComponentProps<typeof ComponentParts.Grabber>, 'children'>
    /** Title props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Description props. */
    description?: Omit<ComponentProps<typeof ComponentParts.Description>, 'children'>
    /** Close button props. */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/drawer
 * @example
 * <Drawer title="Filters" description="Narrow the results." parts={{ root: { swipeDirection: "right" } }}>…</Drawer>
 */
export const Drawer = Object.assign(function Drawer({
  title,
  description,
  trigger = 'Open drawer',
  children,
  closeLabel = 'Close',
  closeIcon = <IconX />,
  showGrabber = true,
  parts = {},
}: DrawerProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger {...parts.trigger}>{trigger}</ComponentParts.Trigger>
      <ComponentParts.Backdrop {...parts.backdrop} />
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          {showGrabber && (
            <ComponentParts.Grabber {...parts.grabber}>
              <ComponentParts.GrabberIndicator />
            </ComponentParts.Grabber>
          )}
          <ComponentParts.Title {...parts.title}>{title}</ComponentParts.Title>
          {description != null && (
            <ComponentParts.Description {...parts.description}>
              {description}
            </ComponentParts.Description>
          )}
          {children}
          <ComponentParts.CloseTrigger
            aria-label={closeLabel}
            title={closeLabel}
            {...parts.closeTrigger}
          >
            <span data-slot="icon" aria-hidden="true">
              {closeIcon}
            </span>
          </ComponentParts.CloseTrigger>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
