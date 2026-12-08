import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("clipboard").parts("root", "control", "trigger", "indicator", "input", "label")

export const parts = anatomy.build()
