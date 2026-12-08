'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Pagination as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type PaginationProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: PaginationProps) {
  return <ComponentParts.Root {...props} />
}

export const Pagination = Object.assign(AssembledComponent, ComponentParts)
