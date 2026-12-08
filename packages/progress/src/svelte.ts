import './styles.css'
import type { ComponentProps } from 'svelte'
import { Progress as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/progress-composition.svelte'
export * from './svelte/ark/index.ts'

export type ProgressProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/progress-composition.svelte. */
export const Progress = Object.assign(AssembledComponent, ComponentParts)
