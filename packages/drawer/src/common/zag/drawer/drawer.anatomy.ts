import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("drawer").parts(
  "positioner",
  "content",
  "title",
  "description",
  "trigger",
  "backdrop",
  "grabber",
  "grabberIndicator",
  "closeTrigger",
  "swipeArea",
)

export const parts = anatomy.build()
