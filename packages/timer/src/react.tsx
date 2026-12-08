'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Timer as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type TimerProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: TimerProps) {
  return <ComponentParts.Root {...props} />
}

export const Timer = Object.assign(AssembledComponent, ComponentParts)
