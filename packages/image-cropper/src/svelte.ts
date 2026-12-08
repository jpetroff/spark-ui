import './styles.css'

import type { ComponentProps } from 'svelte'
import { ImageCropper as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/image-cropper-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled ImageCropper. Subcomponents remain available as ImageCropper.Root, etc. */
export interface ImageCropperProps {
  /** Image URL. */
  src: string
  /** Image alt text. */
  alt: string
  /** Draws rule-of-thirds lines inside the selection. */
  showGrid?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** aspectRatio, cropShape, zoom/defaultZoom, rotation, minSize, maxSize and onCropChange. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Clipping frame props. */
    viewport?: Omit<ComponentProps<typeof ComponentParts.Viewport>, 'children'>
    /** Image props; src and alt come from the wrapper. */
    image?: Omit<ComponentProps<typeof ComponentParts.Image>, 'children' | 'src' | 'alt'>
    /** Crop box props. */
    selection?: Omit<ComponentProps<typeof ComponentParts.Selection>, 'children'>
    /** Props shared by resize handles. */
    handle?: Omit<ComponentProps<typeof ComponentParts.Handle>, 'children' | 'position'>
  }
}

/**
 * Editable markup lives in ./svelte/image-cropper-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/image-cropper
 * @example
 * <ImageCropper src="/photo.jpg" alt="Team photo" />
 */
export const ImageCropper = Object.assign(AssembledComponent, ComponentParts)
