import './styles.css'
import type { ComponentProps } from 'svelte'
import { ToggleGroup as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/toggle-group-composition.svelte'
export * from './svelte/ark/index.ts'

export type ToggleGroupProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/toggle-group-composition.svelte. */
export const ToggleGroup = Object.assign(AssembledComponent, ComponentParts)
