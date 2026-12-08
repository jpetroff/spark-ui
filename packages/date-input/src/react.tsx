'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { DateInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type DateInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: DateInputProps) {
  return <ComponentParts.Root {...props} />
}

export const DateInput = Object.assign(AssembledComponent, ComponentParts)
