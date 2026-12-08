'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Fieldset as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type FieldsetProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: FieldsetProps) {
  return <ComponentParts.Root {...props} />
}

export const Fieldset = Object.assign(AssembledComponent, ComponentParts)
