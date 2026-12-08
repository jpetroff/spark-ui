import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { ThumbProps } from "./slider.types.ts";
import type { SliderProps } from "./slider.types.ts";
import type { MarkerProps } from "./slider.types.ts";

export const props = createProps<SliderProps>()([
  "aria-label",
  "aria-labelledby",
  "dir",
  "disabled",
  "form",
  "getAriaValueText",
  "getRootNode",
  "id",
  "ids",
  "invalid",
  "largeStep",
  "max",
  "min",
  "minStepsBetweenThumbs",
  "name",
  "onFocusChange",
  "onValueChange",
  "onValueChangeEnd",
  "orientation",
  "origin",
  "readOnly",
  "step",
  "thumbAlignment",
  "thumbCollisionBehavior",
  "thumbSize",
  "value",
  "defaultValue",
])

export const splitProps = createSplitProps<Partial<SliderProps>>(props)

export const thumbProps = createProps<ThumbProps>()(["index", "name"])
export const splitThumbProps = createSplitProps<ThumbProps>(thumbProps)
export const markerProps = createProps<MarkerProps>()(["value"])
export const splitMarkerProps = createSplitProps<MarkerProps>(markerProps)
