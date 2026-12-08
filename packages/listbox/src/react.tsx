'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Listbox as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type ListboxProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: ListboxProps) {
  return <ComponentParts.Root {...props} />
}

export const Listbox = Object.assign(AssembledComponent, ComponentParts)
