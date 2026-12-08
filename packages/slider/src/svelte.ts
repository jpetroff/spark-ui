import './styles.css'
import type { ComponentProps } from 'svelte'
import { Slider as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/slider-composition.svelte'
export * from './svelte/ark/index.ts'

export type SliderProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/slider-composition.svelte. */
export const Slider = Object.assign(AssembledComponent, ComponentParts)
