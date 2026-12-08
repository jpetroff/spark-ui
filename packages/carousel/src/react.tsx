'use client'

import './styles.css'
import type { ComponentProps } from 'react'
import { Carousel as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

export type CarouselProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly. Add subcomponents and their props here as needed. */
function AssembledComponent(props: CarouselProps) {
  return <ComponentParts.Root {...props} />
}

export const Carousel = Object.assign(AssembledComponent, ComponentParts)
