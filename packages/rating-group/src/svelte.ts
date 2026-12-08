import './styles.css'
import type { ComponentProps } from 'svelte'
import { RatingGroup as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/rating-group-composition.svelte'
export * from './svelte/ark/index.ts'

export type RatingGroupProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/rating-group-composition.svelte. */
export const RatingGroup = Object.assign(AssembledComponent, ComponentParts)
