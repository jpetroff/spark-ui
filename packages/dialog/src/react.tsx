'use client'

import './styles.css'

import { Fragment, isValidElement } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { IconX } from '@tabler/icons-react'
import { Dialog as DialogParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { cn } from '@spark/utils/spark-utils.ts'
export * from './react/ark/index.ts'

/**
 * Editable assembled Dialog component. Customize its markup and props for your application.
 * Dialog.Root and the other subcomponents remain available for custom compositions.
 * Add application classes through `parts` (className in React, class in Svelte).
 * Tailwind users can put utility strings in those same class props after configuring
 * Tailwind in their application; this component does not require it.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
export interface DialogProps {
  /** Required accessible title. */
  title: ReactNode
  /** Optional accessible description. */
  description?: ReactNode
  /**
   * What opens the dialog. An element, such as `<Button>` or your own component, renders as the
   * trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it
   * must spread props onto one focusable element. Text renders as plain text in a native button.
   * Leave it out for a dialog opened through parts.root.open.
   */
  trigger?: ReactNode
  /** Optional body content after the description. */
  children?: ReactNode
  /** Optional actions below the body. */
  footer?: ReactNode
  /** Replaces the default close icon in the header. */
  closeLabel?: ReactNode
  /** Props for the nested primitives. Add or remove entries with the markup. */
  parts?: {
    /** open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options. */
    root?: Omit<ComponentProps<typeof DialogParts.Root>, 'children'>
    /** Trigger props, merged into the element given as `trigger`. */
    trigger?: Omit<ComponentProps<typeof DialogParts.Trigger>, 'children' | 'asChild'>
    /** Backdrop classes and DOM props. */
    backdrop?: Omit<ComponentProps<typeof DialogParts.Backdrop>, 'children'>
    /** Positioner classes; preserve functional positioning/scroll rules. */
    positioner?: Omit<ComponentProps<typeof DialogParts.Positioner>, 'children'>
    /** Surface classes, DOM events and ref. */
    content?: Omit<ComponentProps<typeof DialogParts.Content>, 'children'>
    /** Accessible title classes and DOM props. */
    title?: Omit<ComponentProps<typeof DialogParts.Title>, 'children'>
    /** Accessible description classes and DOM props. */
    description?: Omit<ComponentProps<typeof DialogParts.Description>, 'children'>
    /** Close trigger props, merged into its Button. */
    closeTrigger?: Omit<ComponentProps<typeof DialogParts.CloseTrigger>, 'children' | 'asChild'>
  }
}

/**
 * Assembled component with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/dialog
 * @example
 * <Dialog title="Notifications" description="You are all caught up." trigger={<Button>Open</Button>} parts={{ content: { className: "notification-panel" } }} />
 */
export const Dialog = Object.assign(function Dialog({
  title,
  description,
  trigger,
  children,
  footer,
  closeLabel,
  parts = {},
}: DialogProps) {
  // An element becomes the trigger (asChild); anything else is text in a plain native button.
  const element = isValidElement(trigger) && trigger.type !== Fragment
  return (
    <DialogParts.Root {...parts.root}>
      {trigger != null && (
        <DialogParts.Trigger
          {...parts.trigger}
          asChild={element}
          className={cn(!element && 'spark-text-trigger', parts.trigger?.className)}
        >
          {trigger}
        </DialogParts.Trigger>
      )}
      <DialogParts.Backdrop {...parts.backdrop} />
      <DialogParts.Positioner {...parts.positioner}>
        <DialogParts.Content {...parts.content}>
          <header data-layout="modal-header row start between">
            <DialogParts.Title {...parts.title}>{title}</DialogParts.Title>
            <DialogParts.CloseTrigger
              aria-label={closeLabel == null ? 'Close' : undefined}
              {...parts.closeTrigger}
              asChild
            >
              {closeLabel == null ? (
                <Button variant="inline" backdrop icon={<IconX />} />
              ) : (
                <Button variant="outline">{closeLabel}</Button>
              )}
            </DialogParts.CloseTrigger>
          </header>
          {(description != null || children != null) && (
            <div data-layout="modal-content column">
              {description != null && (
                <DialogParts.Description {...parts.description}>
                  {description}
                </DialogParts.Description>
              )}
              {children}
            </div>
          )}
          {footer != null && <footer data-layout="modal-footer row wrap">{footer}</footer>}
        </DialogParts.Content>
      </DialogParts.Positioner>
    </DialogParts.Root>
  )
}, DialogParts)
