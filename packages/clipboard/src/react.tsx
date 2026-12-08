'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Clipboard as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type ClipboardProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: ClipboardProps) {
  return <ComponentParts.Root {...props} />
}

export const Clipboard = Object.assign(AssembledComponent, ComponentParts)
