import './styles.css'
import type { ComponentProps } from 'svelte'
import { Avatar as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/avatar-composition.svelte'
export * from './svelte/ark/index.ts'

export type AvatarProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/avatar-composition.svelte. */
export const Avatar = Object.assign(AssembledComponent, ComponentParts)
