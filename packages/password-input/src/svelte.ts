import './styles.css'
import type { ComponentProps } from 'svelte'
import { PasswordInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/password-input-composition.svelte'
export * from './svelte/ark/index.ts'

export type PasswordInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/password-input-composition.svelte. */
export const PasswordInput = Object.assign(AssembledComponent, ComponentParts)
