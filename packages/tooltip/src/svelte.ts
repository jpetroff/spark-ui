import './styles.css'
import type { ComponentProps } from 'svelte'
import { Tooltip as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tooltip-composition.svelte'
export * from './svelte/ark/index.ts'

export type TooltipProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/tooltip-composition.svelte. */
export const Tooltip = Object.assign(AssembledComponent, ComponentParts)
