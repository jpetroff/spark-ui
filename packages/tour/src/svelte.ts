import './styles.css'
import type { ComponentProps } from 'svelte'
import { Tour as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tour-composition.svelte'
export * from './svelte/ark/index.ts'

export type TourProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/tour-composition.svelte. */
export const Tour = Object.assign(AssembledComponent, ComponentParts)
