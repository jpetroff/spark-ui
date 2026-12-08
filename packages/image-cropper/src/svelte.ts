import './styles.css'
import type { ComponentProps } from 'svelte'
import { ImageCropper as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/image-cropper-composition.svelte'
export * from './svelte/ark/index.ts'

export type ImageCropperProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/image-cropper-composition.svelte. */
export const ImageCropper = Object.assign(AssembledComponent, ComponentParts)
