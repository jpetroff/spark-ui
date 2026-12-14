'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { SignaturePad as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconRotate } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled SignaturePad. Subcomponents remain available as SignaturePad.Root, etc. */
export interface SignaturePadProps {
  /** Visible label. */
  label: ReactNode
  /** Accessible name of the clear button. */
  clearLabel?: string
  /** Clear button icon. Defaults to the Tabler `rotate` icon. */
  clearIcon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** paths/defaultPaths, onDraw, onDrawEnd, drawing options, disabled, readOnly and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Drawing surface props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Stroke layer props. */
    segment?: Omit<ComponentProps<typeof ComponentParts.Segment>, 'children'>
    /** Baseline props. */
    guide?: Omit<ComponentProps<typeof ComponentParts.Guide>, 'children'>
    /** Clear button props. */
    clearTrigger?: Omit<ComponentProps<typeof ComponentParts.ClearTrigger>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/signature-pad
 * @example
 * <SignaturePad label="Sign here" parts={{ root: { onDrawEnd: (details) => details.getDataUrl("image/png").then(save) } }} />
 */
export const SignaturePad = Object.assign(function SignaturePad({
  label,
  clearLabel = 'Clear signature',
  clearIcon = <IconRotate />,
  parts = {},
}: SignaturePadProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Segment {...parts.segment} />
        <ComponentParts.Guide {...parts.guide} />
        <ComponentParts.ClearTrigger
          aria-label={clearLabel}
          title={clearLabel}
          {...parts.clearTrigger}
          asChild
        >
          <Button.Root variant="inline" backdrop data-icon-only="">
            <span data-slot="icon" aria-hidden="true">
              {clearIcon}
            </span>
          </Button.Root>
        </ComponentParts.ClearTrigger>
      </ComponentParts.Control>
    </ComponentParts.Root>
  )
}, ComponentParts)
