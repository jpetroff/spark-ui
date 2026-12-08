'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Tooltip as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type TooltipProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: TooltipProps) {
  return <ComponentParts.Root {...props} />
}

export const Tooltip = Object.assign(AssembledComponent, ComponentParts)
