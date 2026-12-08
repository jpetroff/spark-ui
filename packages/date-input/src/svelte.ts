import './styles.css'
import type { ComponentProps } from 'svelte'
import { DateInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/date-input-composition.svelte'
export * from './svelte/ark/index.ts'

export type DateInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/date-input-composition.svelte. */
export const DateInput = Object.assign(AssembledComponent, ComponentParts)
