'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { TagsInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type TagsInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: TagsInputProps) {
  return <ComponentParts.Root {...props} />
}

export const TagsInput = Object.assign(AssembledComponent, ComponentParts)
