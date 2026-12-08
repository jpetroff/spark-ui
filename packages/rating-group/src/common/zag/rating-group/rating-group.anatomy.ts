import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("rating-group").parts("root", "label", "item", "control")
export const parts = anatomy.build()
