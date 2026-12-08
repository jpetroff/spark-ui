'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { ImageCropper as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type ImageCropperProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: ImageCropperProps) {
  return <ComponentParts.Root {...props} />
}

export const ImageCropper = Object.assign(AssembledComponent, ComponentParts)
