import './styles.css'
import type { ComponentProps } from 'svelte'
import { Listbox as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/listbox-composition.svelte'
export * from './svelte/ark/index.ts'

export type ListboxProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/listbox-composition.svelte. */
export const Listbox = Object.assign(AssembledComponent, ComponentParts)
