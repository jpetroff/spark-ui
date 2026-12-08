import './styles.css'
import type { ComponentProps } from 'svelte'
import { Editable as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/editable-composition.svelte'
export * from './svelte/ark/index.ts'

export type EditableProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/editable-composition.svelte. */
export const Editable = Object.assign(AssembledComponent, ComponentParts)
