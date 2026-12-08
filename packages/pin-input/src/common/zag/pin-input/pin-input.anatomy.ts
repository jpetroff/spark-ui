import { createAnatomy } from "@spark/shared/common/zag/anatomy/create-anatomy.ts";

export const anatomy = createAnatomy("pinInput").parts("root", "label", "input", "control")
export const parts = anatomy.build()
