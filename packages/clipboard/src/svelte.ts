import './styles.css'
import type { ComponentProps } from 'svelte'
import { Clipboard as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/clipboard-composition.svelte'
export * from './svelte/ark/index.ts'

export type ClipboardProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/clipboard-composition.svelte. */
export const Clipboard = Object.assign(AssembledComponent, ComponentParts)
