'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Marquee as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type MarqueeProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: MarqueeProps) {
  return <ComponentParts.Root {...props} />
}

export const Marquee = Object.assign(AssembledComponent, ComponentParts)
