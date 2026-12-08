import './styles.css'
import type { ComponentProps } from 'svelte'
import { Marquee as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/marquee-composition.svelte'
export * from './svelte/ark/index.ts'

export type MarqueeProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/marquee-composition.svelte. */
export const Marquee = Object.assign(AssembledComponent, ComponentParts)
