import './styles.css'
import type { ComponentProps } from 'svelte'
import { Timer as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/timer-composition.svelte'
export * from './svelte/ark/index.ts'

export type TimerProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/timer-composition.svelte. */
export const Timer = Object.assign(AssembledComponent, ComponentParts)
