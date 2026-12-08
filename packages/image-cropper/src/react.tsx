'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { ImageCropper as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/image-cropper
 * @example
 * <ImageCropper src="/photo.jpg" alt="Team photo" parts={{ root: { aspectRatio: 1 } }} />
 */
export const ImageCropper = Object.assign(function ImageCropper({
  src,
  alt,
  showGrid = true,
  parts = {},
}: ImageCropperProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Viewport {...parts.viewport}>
        <ComponentParts.Image {...parts.image} src={src} alt={alt} />
        <ComponentParts.Selection {...parts.selection}>
          {ComponentParts.handles.map((position) => (
            <ComponentParts.Handle {...parts.handle} key={position} position={position}>
              <span data-slot="handle" />
            </ComponentParts.Handle>
          ))}
          {showGrid && (
            <>
              <ComponentParts.Grid axis="horizontal" />
              <ComponentParts.Grid axis="vertical" />
            </>
          )}
        </ComponentParts.Selection>
      </ComponentParts.Viewport>
    </ComponentParts.Root>
  )
}, ComponentParts)
