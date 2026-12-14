'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Clipboard as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconCheck, IconCopy } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled Clipboard. Subcomponents remain available as Clipboard.Root, etc. */
export interface ClipboardProps {
  /** Label for the read-only value. */
  label: ReactNode
  /** Accessible name of the copy button. */
  copyLabel?: string
  /** Text announced and shown after copying. */
  copiedLabel?: string
  /** Copy button icon. Defaults to the Tabler `copy` icon. */
  icon?: ReactNode
  /** Icon shown after copying. Defaults to the Tabler `check` icon. */
  copiedIcon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onStatusChange and timeout. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row that holds the input and trigger. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Read-only input props. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Copy button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Icon swap props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children' | 'copied'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/clipboard
 * @example
 * <Clipboard label="Invite link" parts={{ root: { defaultValue: "https://example.com/invite" } }} />
 */
export const Clipboard = Object.assign(function Clipboard({
  label,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  icon = <IconCopy />,
  copiedIcon = <IconCheck />,
  parts = {},
}: ClipboardProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Input {...parts.input} />
        <ComponentParts.Context>
          {(clipboard) => (
            <ComponentParts.Trigger
              aria-label={clipboard.copied ? copiedLabel : copyLabel}
              title={clipboard.copied ? copiedLabel : copyLabel}
              {...parts.trigger}
              asChild
            >
              <Button.Root variant="inline" backdrop data-icon-only="">
                <ComponentParts.Indicator
                  {...parts.indicator}
                  copied={
                    <span data-slot="icon" aria-hidden="true">
                      {copiedIcon}
                    </span>
                  }
                >
                  <span data-slot="icon" aria-hidden="true">
                    {icon}
                  </span>
                </ComponentParts.Indicator>
              </Button.Root>
            </ComponentParts.Trigger>
          )}
        </ComponentParts.Context>
      </ComponentParts.Control>
    </ComponentParts.Root>
  )
}, ComponentParts)
