import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("marquee").parts("root", "viewport", "content", "edge", "item")

export const parts = anatomy.build()
