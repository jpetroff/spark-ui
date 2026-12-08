'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { PasswordInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type PasswordInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: PasswordInputProps) {
  return <ComponentParts.Root {...props} />
}

export const PasswordInput = Object.assign(AssembledComponent, ComponentParts)
