import './styles.css'
import type { ComponentProps } from 'svelte'
import { AngleSlider as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/angle-slider-composition.svelte'
export * from './svelte/ark/index.ts'

export type AngleSliderProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/angle-slider-composition.svelte. */
export const AngleSlider = Object.assign(AssembledComponent, ComponentParts)
