'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Splitter as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type SplitterProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: SplitterProps) {
  return <ComponentParts.Root {...props} />
}

export const Splitter = Object.assign(AssembledComponent, ComponentParts)
