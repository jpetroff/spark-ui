import './styles.css'
import type { ComponentProps } from 'svelte'
import { Pagination as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/pagination-composition.svelte'
export * from './svelte/ark/index.ts'

export type PaginationProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/pagination-composition.svelte. */
export const Pagination = Object.assign(AssembledComponent, ComponentParts)
