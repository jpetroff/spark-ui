'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { NavigationMenu as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type NavigationMenuProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: NavigationMenuProps) {
  return <ComponentParts.Root {...props} />
}

export const NavigationMenu = Object.assign(AssembledComponent, ComponentParts)
