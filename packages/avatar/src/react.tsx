'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Avatar as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type AvatarProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: AvatarProps) {
  return <ComponentParts.Root {...props} />
}

export const Avatar = Object.assign(AssembledComponent, ComponentParts)
