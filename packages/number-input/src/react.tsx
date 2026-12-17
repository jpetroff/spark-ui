'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { NumberInput as ComponentParts } from './react/ark/index.ts'
import { IconMinus, IconPlus } from '@tabler/icons-react'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

/** Editable assembled NumberInput. Subcomponents remain available as NumberInput.Root, etc. */
export interface NumberInputProps {
  /** Decrease button icon. Defaults to the Tabler `minus` icon. */
  decrementIcon?: ReactNode
  /** Increase button icon. Defaults to the Tabler `plus` icon. */
  incrementIcon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Value/defaultValue, min, max, step, disabled, name and change callbacks. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Layout around the input and step buttons. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Input classes, placeholder, ref and events. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Decrease trigger props, merged into its icon-only Button (variant="outline"). */
    decrementTrigger?: Omit<
      ComponentProps<typeof ComponentParts.DecrementTrigger>,
      'children' | 'asChild'
    >
    /** Increase trigger props, merged into its icon-only Button (variant="outline"). */
    incrementTrigger?: Omit<
      ComponentProps<typeof ComponentParts.IncrementTrigger>,
      'children' | 'asChild'
    >
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/number-input
 * @example
 * <Field label="Quantity"><NumberInput parts={{ root: { defaultValue: "1", min: 0, max: 10 } }} /></Field>
 */
export const NumberInput = Object.assign(function NumberInput({
  decrementIcon = <IconMinus />,
  incrementIcon = <IconPlus />,
  parts = {},
}: NumberInputProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.DecrementTrigger
          aria-label="Decrease value"
          {...parts.decrementTrigger}
          asChild
        >
          <Button variant="outline" icon={decrementIcon} />
        </ComponentParts.DecrementTrigger>
        <ComponentParts.Input {...parts.input} />
        <ComponentParts.IncrementTrigger
          aria-label="Increase value"
          {...parts.incrementTrigger}
          asChild
        >
          <Button variant="outline" icon={incrementIcon} />
        </ComponentParts.IncrementTrigger>
      </ComponentParts.Control>
    </ComponentParts.Root>
  )
}, ComponentParts)
