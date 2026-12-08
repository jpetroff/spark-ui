'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseImageCropperReturn } from "./use-image-cropper.ts";

export interface UseImageCropperContext extends UseImageCropperReturn {}

export const [ImageCropperProvider, useImageCropperContext] = createContext<UseImageCropperContext>({
  name: 'ImageCropperContext',
  hookName: 'useImageCropperContext',
  providerName: '<ImageCropperProvider />',
})
