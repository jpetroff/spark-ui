'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Steps as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type StepsProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: StepsProps) {
  return <ComponentParts.Root {...props} />
}

export const Steps = Object.assign(AssembledComponent, ComponentParts)
