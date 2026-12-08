'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { QrCode as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type QrCodeProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: QrCodeProps) {
  return <ComponentParts.Root {...props} />
}

export const QrCode = Object.assign(AssembledComponent, ComponentParts)
