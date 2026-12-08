import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("image-cropper").parts("root", "viewport", "image", "selection", "handle", "grid")

export const parts = anatomy.build()
