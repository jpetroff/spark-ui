import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("date-input").parts(
  "root",
  "label",
  "control",
  "segmentGroup",
  "segment",
  "hiddenInput",
)

export const parts = anatomy.build()
