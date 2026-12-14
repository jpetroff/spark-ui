'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { PasswordInput as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { IconEye, IconEyeOff } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Editable assembled PasswordInput. Subcomponents remain available as PasswordInput.Root, etc. */
export interface PasswordInputProps {
  /** Visible label. */
  label: ReactNode
  /** Accessible name of the visibility button. */
  showLabel?: string
  /** Icon while the password is visible. Defaults to the Tabler `eye` icon. */
  icon?: ReactNode
  /** Icon while the password is hidden. Defaults to the Tabler `eye-off` icon. */
  hiddenIcon?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** visible/defaultVisible, onVisibilityChange, disabled, invalid, readOnly and autoComplete. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Box around the input and button. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Password input props, such as name and placeholder. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Visibility button props; it renders Button variant="inline" through asChild. */
    visibilityTrigger?: Omit<ComponentProps<typeof ComponentParts.VisibilityTrigger>, 'children'>
    /** Icon swap props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children' | 'fallback'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/password-input
 * @example
 * <PasswordInput label="Password" parts={{ input: { name: "password", autoComplete: "current-password" } }} />
 */
export const PasswordInput = Object.assign(function PasswordInput({
  label,
  showLabel = 'Show password',
  icon = <IconEye />,
  hiddenIcon = <IconEyeOff />,
  parts = {},
}: PasswordInputProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Input {...parts.input} />
        <ComponentParts.VisibilityTrigger
          aria-label={showLabel}
          title={showLabel}
          {...parts.visibilityTrigger}
          asChild
        >
          <Button.Root variant="inline" backdrop data-icon-only="">
            <ComponentParts.Indicator
              {...parts.indicator}
              fallback={
                <span data-slot="icon" aria-hidden="true">
                  {hiddenIcon}
                </span>
              }
            >
              <span data-slot="icon" aria-hidden="true">
                {icon}
              </span>
            </ComponentParts.Indicator>
          </Button.Root>
        </ComponentParts.VisibilityTrigger>
      </ComponentParts.Control>
    </ComponentParts.Root>
  )
}, ComponentParts)
