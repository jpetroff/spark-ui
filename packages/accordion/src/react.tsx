'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Accordion as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type AccordionProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: AccordionProps) {
  return <ComponentParts.Root {...props} />
}

export const Accordion = Object.assign(AssembledComponent, ComponentParts)
