'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Checkbox as CheckboxParts } from './react/ark/index.ts'
import { IconCheck, IconMinus } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/**
 * Editable assembled Checkbox component. Customize its markup and props for your application.
 * Checkbox.Root and the other subcomponents remain available for custom compositions.
 * Add application classes through `parts` (className in React, class in Svelte).
 * Tailwind users can put utility strings in those same class props after configuring
 * Tailwind in their application; this component does not require it.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
export interface CheckboxProps {
  /**
   * Text beside the control; it is the click target and the accessible name. Leave it out when
   * a surrounding Field labels the control.
   */
  children?: ReactNode
  /** Checked mark content. Defaults to the Tabler `check` icon; pass an icon element to replace it. */
  indicator?: ReactNode
  /** Mixed-state mark content. Defaults to the Tabler `minus` icon. */
  indeterminateIndicator?: ReactNode
  /** Props for the nested primitives. Add or remove entries with the markup. */
  parts?: {
    /** checked/defaultChecked, onCheckedChange, disabled, invalid, name and value. */
    root?: Omit<ComponentProps<typeof CheckboxParts.Root>, 'children'>
    /** Visual box; add className/class here. */
    control?: Omit<ComponentProps<typeof CheckboxParts.Control>, 'children'>
    /** Checked indicator props; its children are supplied by the wrapper. */
    indicator?: Omit<ComponentProps<typeof CheckboxParts.Indicator>, 'children'>
    /** Mixed-state indicator; indeterminate is fixed by the wrapper. */
    indeterminateIndicator?: Omit<
      ComponentProps<typeof CheckboxParts.Indicator>,
      'children' | 'indeterminate'
    >
    /** Label classes and DOM events. */
    label?: Omit<ComponentProps<typeof CheckboxParts.Label>, 'children'>
    /** Native form input; preserve this part for submission and accessibility. */
    hiddenInput?: Omit<ComponentProps<typeof CheckboxParts.HiddenInput>, 'children'>
  }
}

/**
 * Assembled component with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/checkbox
 * @example
 * <Checkbox parts={{ root: { defaultChecked: true, name: "terms" } }}>Accept terms</Checkbox>
 */
export const Checkbox = Object.assign(function Checkbox({
  children,
  indicator = <IconCheck />,
  indeterminateIndicator = <IconMinus />,
  parts = {},
}: CheckboxProps) {
  return (
    <CheckboxParts.Root {...parts.root}>
      {/* Icon-sized footprint around the box; the theme's shared checkmark draws both. */}
      <span data-slot="checkmark">
        <CheckboxParts.Control {...parts.control}>
          <CheckboxParts.Indicator aria-hidden="true" {...parts.indicator}>
            {indicator}
          </CheckboxParts.Indicator>
          <CheckboxParts.Indicator
            aria-hidden="true"
            {...parts.indeterminateIndicator}
            indeterminate
          >
            {indeterminateIndicator}
          </CheckboxParts.Indicator>
        </CheckboxParts.Control>
      </span>
      {children != null && <CheckboxParts.Label {...parts.label}>{children}</CheckboxParts.Label>}
      <CheckboxParts.HiddenInput {...parts.hiddenInput} />
    </CheckboxParts.Root>
  )
}, CheckboxParts)
