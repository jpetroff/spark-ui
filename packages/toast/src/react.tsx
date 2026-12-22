'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { Toast as ComponentParts, Toaster } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'

export * from './react/ark/index.ts'

/** Editable notification region. Create the store once and call toaster.create() to show a toast. */
export interface ToastProps {
  /** Stable createToaster() store; create one per notification region. */
  toaster: ComponentProps<typeof Toaster>['toaster']
  parts?: {
    /** Notification region label and layout props. */
    toaster?: Omit<ComponentProps<typeof Toaster>, 'toaster' | 'children'>
    /** Individual toast surface props. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Notification title props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Notification description props. */
    description?: Omit<ComponentProps<typeof ComponentParts.Description>, 'children'>
    /** Dismiss trigger props, merged into its Button (variant="outline"). */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children' | 'asChild'>
  }
}

/**
 * Editable store renderer; Toast.Root and other primitives remain attached for custom layouts.
 * Ark behavior: https://ark-ui.com/docs/components/toast
 * @example
 * const toaster = createToaster({ placement: 'bottom-end' })
 * // Render <Toast toaster={toaster} />, then call toaster.create({ title: 'Saved', type: 'success' }).
 */
function AssembledComponent({ toaster, parts = {} }: ToastProps) {
  return (
    <Toaster {...parts.toaster} toaster={toaster}>
      {(toast) => (
        <ComponentParts.Root data-layout="toast" data-combo="block" {...parts.root}>
          <div data-combo={toast.description != null ? 'mid multiline' : 'mid'}>
            {toast.title != null && (
              <ComponentParts.Title {...parts.title}>{toast.title}</ComponentParts.Title>
            )}
            {toast.description != null && (
              <ComponentParts.Description {...parts.description}>
                {toast.description}
              </ComponentParts.Description>
            )}
          </div>
          <div data-combo="trailing center">
            <ComponentParts.CloseTrigger {...parts.closeTrigger} asChild>
              <Button variant="outline">Dismiss</Button>
            </ComponentParts.CloseTrigger>
          </div>
        </ComponentParts.Root>
      )}
    </Toaster>
  )
}

export const Toast = Object.assign(AssembledComponent, ComponentParts)
