import './styles.css'
import type { ComponentProps } from 'svelte'
import { Carousel as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/carousel-composition.svelte'
export * from './svelte/ark/index.ts'

export type CarouselProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/carousel-composition.svelte. */
export const Carousel = Object.assign(AssembledComponent, ComponentParts)
