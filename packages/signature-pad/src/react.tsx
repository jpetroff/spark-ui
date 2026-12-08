'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { SignaturePad as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type SignaturePadProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: SignaturePadProps) {
  return <ComponentParts.Root {...props} />
}

export const SignaturePad = Object.assign(AssembledComponent, ComponentParts)
