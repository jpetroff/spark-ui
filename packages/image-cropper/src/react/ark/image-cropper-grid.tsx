'use client'

import type { GridProps } from '../../common/zag/image-cropper/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useImageCropperContext } from "./use-image-cropper-context.ts";

export interface ImageCropperGridBaseProps extends PolymorphicProps, GridProps {}
export interface ImageCropperGridProps extends HTMLProps<'div'>, ImageCropperGridBaseProps {}

export const ImageCropperGrid = forwardRef<HTMLDivElement, ImageCropperGridProps>((props, ref) => {
  const { axis, ...localProps } = props
  const imageCropper = useImageCropperContext()
  const mergedProps = mergeProps(imageCropper.getGridProps({ axis }), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

ImageCropperGrid.displayName = 'ImageCropperGrid'
