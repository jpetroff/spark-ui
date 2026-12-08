import './styles.css'
import type { ComponentProps } from 'svelte'
import { Accordion as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/accordion-composition.svelte'
export * from './svelte/ark/index.ts'

export type AccordionProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/accordion-composition.svelte. */
export const Accordion = Object.assign(AssembledComponent, ComponentParts)
