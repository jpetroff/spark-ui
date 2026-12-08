import './styles.css'
import type { ComponentProps } from 'svelte'
import { QrCode as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/qr-code-composition.svelte'
export * from './svelte/ark/index.ts'

export type QrCodeProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/qr-code-composition.svelte. */
export const QrCode = Object.assign(AssembledComponent, ComponentParts)
