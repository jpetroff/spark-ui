import './styles.css'
import type { ComponentProps } from 'svelte'
import { Steps as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/steps-composition.svelte'
export * from './svelte/ark/index.ts'

export type StepsProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/steps-composition.svelte. */
export const Steps = Object.assign(AssembledComponent, ComponentParts)
