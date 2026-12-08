import './styles.css'
import type { ComponentProps } from 'svelte'
import { Collapsible as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/collapsible-composition.svelte'
export * from './svelte/ark/index.ts'

export type CollapsibleProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/collapsible-composition.svelte. */
export const Collapsible = Object.assign(AssembledComponent, ComponentParts)
