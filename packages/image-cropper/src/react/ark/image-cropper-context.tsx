'use client'

import type { ReactNode } from 'react'
import { type UseImageCropperContext } from "./use-image-cropper-context.ts";
import { useImageCropperContext } from "./use-image-cropper-context.ts";

export interface ImageCropperContextProps {
  children: (context: UseImageCropperContext) => ReactNode
}

export const ImageCropperContext = (props: ImageCropperContextProps) => props.children(useImageCropperContext())
