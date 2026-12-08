'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { PinInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type PinInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: PinInputProps) {
  return <ComponentParts.Root {...props} />
}

export const PinInput = Object.assign(AssembledComponent, ComponentParts)
