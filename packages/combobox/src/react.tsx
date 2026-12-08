'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Combobox as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type ComboboxProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: ComboboxProps) {
  return <ComponentParts.Root {...props} />
}

export const Combobox = Object.assign(AssembledComponent, ComponentParts)
