import './styles.css'
import type { ComponentProps } from 'svelte'
import { Fieldset as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/fieldset-composition.svelte'
export * from './svelte/ark/index.ts'

export type FieldsetProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/fieldset-composition.svelte. */
export const Fieldset = Object.assign(AssembledComponent, ComponentParts)
