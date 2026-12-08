import './styles.css'
import type { ComponentProps } from 'svelte'
import { ColorPicker as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/color-picker-composition.svelte'
export * from './svelte/ark/index.ts'

export type ColorPickerProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/color-picker-composition.svelte. */
export const ColorPicker = Object.assign(AssembledComponent, ComponentParts)
