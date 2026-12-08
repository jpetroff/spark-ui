import './styles.css'
import type { ComponentProps } from 'svelte'
import { Splitter as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/splitter-composition.svelte'
export * from './svelte/ark/index.ts'

export type SplitterProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/splitter-composition.svelte. */
export const Splitter = Object.assign(AssembledComponent, ComponentParts)
