'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { FileUpload as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type FileUploadProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: FileUploadProps) {
  return <ComponentParts.Root {...props} />
}

export const FileUpload = Object.assign(AssembledComponent, ComponentParts)
