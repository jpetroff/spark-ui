import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseImageCropperReturn } from "./use-image-cropper.svelte.ts";

export interface UseImageCropperContext extends UseImageCropperReturn {}
export const [ImageCropperProvider, useImageCropperContext] = createContext<UseImageCropperContext>({
  name: 'ImageCropperContext',
})
