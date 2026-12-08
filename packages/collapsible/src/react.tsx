'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Collapsible as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type CollapsibleProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: CollapsibleProps) {
  return <ComponentParts.Root {...props} />
}

export const Collapsible = Object.assign(AssembledComponent, ComponentParts)
