import './styles.css'
import type { ComponentProps } from 'svelte'
import { Toc as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/toc-composition.svelte'
export * from './svelte/ark/index.ts'

export type TocProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/toc-composition.svelte. */
export const Toc = Object.assign(AssembledComponent, ComponentParts)
