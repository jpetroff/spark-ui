'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { AngleSlider as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type AngleSliderProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: AngleSliderProps) {
  return <ComponentParts.Root {...props} />
}

export const AngleSlider = Object.assign(AssembledComponent, ComponentParts)
