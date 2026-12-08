import './styles.css'
import type { ComponentProps } from 'svelte'
import { FileUpload as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/file-upload-composition.svelte'
export * from './svelte/ark/index.ts'

export type FileUploadProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/file-upload-composition.svelte. */
export const FileUpload = Object.assign(AssembledComponent, ComponentParts)
