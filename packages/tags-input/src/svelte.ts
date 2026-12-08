import './styles.css'
import type { ComponentProps } from 'svelte'
import { TagsInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tags-input-composition.svelte'
export * from './svelte/ark/index.ts'

export type TagsInputProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/tags-input-composition.svelte. */
export const TagsInput = Object.assign(AssembledComponent, ComponentParts)
