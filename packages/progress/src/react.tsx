'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Progress as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type ProgressProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: ProgressProps) {
  return <ComponentParts.Root {...props} />
}

export const Progress = Object.assign(AssembledComponent, ComponentParts)
