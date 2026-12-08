'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { RatingGroup as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type RatingGroupProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: RatingGroupProps) {
  return <ComponentParts.Root {...props} />
}

export const RatingGroup = Object.assign(AssembledComponent, ComponentParts)
