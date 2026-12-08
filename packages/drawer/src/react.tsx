'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Drawer as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type DrawerProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: DrawerProps) {
  return <ComponentParts.Root {...props} />
}

export const Drawer = Object.assign(AssembledComponent, ComponentParts)
