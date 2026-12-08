import './styles.css'
import type { ComponentProps } from 'svelte'
import { Combobox as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/combobox-composition.svelte'
export * from './svelte/ark/index.ts'

export type ComboboxProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/combobox-composition.svelte. */
export const Combobox = Object.assign(AssembledComponent, ComponentParts)
