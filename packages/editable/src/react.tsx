'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Editable as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type EditableProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: EditableProps) {
  return <ComponentParts.Root {...props} />
}

export const Editable = Object.assign(AssembledComponent, ComponentParts)
