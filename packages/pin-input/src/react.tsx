'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { PinInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled PinInput. Subcomponents remain available as PinInput.Root, etc. */
export interface PinInputProps {
  /** Number of single-character boxes. */
  length?: number
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onValueComplete, type, mask, otp, placeholder, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'count'>
    /** Row of boxes. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by the boxes; each index comes from length. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children' | 'index'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/pin-input
 * @example
 * <Field label="Verification code"><PinInput length={6} parts={{ root: { otp: true } }} /></Field>
 */
export const PinInput = Object.assign(function PinInput({ length = 4, parts = {} }: PinInputProps) {
  return (
    <ComponentParts.Root {...parts.root} count={length}>
      <ComponentParts.Control {...parts.control}>
        {Array.from({ length }, (_, index) => (
          <ComponentParts.Input {...parts.input} key={index} index={index} />
        ))}
      </ComponentParts.Control>
      <ComponentParts.HiddenInput {...parts.hiddenInput} />
    </ComponentParts.Root>
  )
}, ComponentParts)
