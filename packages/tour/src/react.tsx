'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Tour as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type TourProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: TourProps) {
  return <ComponentParts.Root {...props} />
}

export const Tour = Object.assign(AssembledComponent, ComponentParts)
