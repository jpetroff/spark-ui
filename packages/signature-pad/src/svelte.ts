import './styles.css'
import type { ComponentProps } from 'svelte'
import { SignaturePad as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/signature-pad-composition.svelte'
export * from './svelte/ark/index.ts'

export type SignaturePadProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/signature-pad-composition.svelte. */
export const SignaturePad = Object.assign(AssembledComponent, ComponentParts)
