import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { StepsProps } from "./steps.types.ts";

export const props = createProps<StepsProps>()([
  "count",
  "defaultStep",
  "dir",
  "getRootNode",
  "id",
  "ids",
  "isStepSkippable",
  "isStepValid",
  "linear",
  "onStepChange",
  "onStepComplete",
  "onStepInvalid",
  "orientation",
  "step",
])

export const splitProps = createSplitProps<Partial<StepsProps>>(props)
