'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Slider as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type SliderProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: SliderProps) {
  return <ComponentParts.Root {...props} />
}

export const Slider = Object.assign(AssembledComponent, ComponentParts)
