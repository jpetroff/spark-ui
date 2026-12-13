'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Button as ButtonPrimitive } from './react/button.tsx'
import { ListItem } from '@spark/list-item/react.tsx'
export type { ButtonProps as ButtonRootProps } from './react/button.tsx'

/**
 * Editable assembled Button component. Customize its markup and props for your application.
 * Button.Root and the other subcomponents remain available for custom compositions.
 * Add application classes through `parts` (className in React, class in Svelte).
 * Tailwind users can put utility strings in those same class props after configuring
 * Tailwind in their application; this component does not require it.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
export interface ButtonProps {
  /** Button label. Leave it out with `icon` for a square icon-only button. */
  children?: ReactNode
  /**
   * Leading icon, rendered in the shared icon slot. Icon-only buttons need
   * parts.button['aria-label']. The content is laid out by ListItem, the same row layout as Menu
   * and Select, so a Button beside them shares their spacing at every density.
   */
  icon?: ReactNode
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Props for the nested primitives. Add or remove entries with the markup. */
  parts?: {
    /** Native button events, ref, disabled, type, variant and size. */
    button?: Omit<ComponentProps<typeof ButtonPrimitive>, 'children'>
  }
}

/**
 * Assembled component with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/button
 * @example
 * <Button parts={{ button: { variant: "outline", disabled: false } }}>Save</Button>
 * <Button icon={<PlusIcon />}>Add</Button>
 * <Button icon={<TrashIcon />} parts={{ button: { "aria-label": "Delete" } }} />
 */
export const Button = Object.assign(
  function Button({ children, icon, endIcon, parts = {} }: ButtonProps) {
    const hasLabel = children != null && children !== false && children !== ''
    const iconOnly = !hasLabel && (icon != null || endIcon != null)
    return (
      <ButtonPrimitive data-icon-only={iconOnly ? '' : undefined} {...parts.button}>
        <ListItem icon={icon} label={hasLabel ? children : undefined} endIcon={endIcon} />
      </ButtonPrimitive>
    )
  },
  { Root: ButtonPrimitive },
)
