import './styles.css'
import type { ComponentProps } from 'svelte'
import { PinInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/pin-input-composition.svelte'
export * from './svelte/ark/index.ts'

export type PinInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/pin-input-composition.svelte. */
export const PinInput = Object.assign(AssembledComponent, ComponentParts)
