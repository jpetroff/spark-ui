import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { AngleSliderProps } from "./angle-slider.types.ts";

export const props = createProps<AngleSliderProps>()([
  "aria-label",
  "aria-labelledby",
  "dir",
  "disabled",
  "getRootNode",
  "id",
  "ids",
  "invalid",
  "name",
  "onValueChange",
  "onValueChangeEnd",
  "readOnly",
  "step",
  "value",
  "defaultValue",
])

export const splitProps = createSplitProps<Partial<AngleSliderProps>>(props)
