'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Toc as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type TocProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: TocProps) {
  return <ComponentParts.Root {...props} />
}

export const Toc = Object.assign(AssembledComponent, ComponentParts)
