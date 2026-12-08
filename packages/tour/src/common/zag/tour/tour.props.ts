import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { TourProps } from "./tour.types.ts";

export const props = createProps<TourProps>()([
  "closeOnEscape",
  "closeOnInteractOutside",
  "dir",
  "getRootNode",
  "id",
  "ids",
  "keyboardNavigation",
  "onFocusOutside",
  "onInteractOutside",
  "onPointerDownOutside",
  "onStatusChange",
  "onStepChange",
  "onStepsChange",
  "preventInteraction",
  "scrollToTargetFn",
  "spotlightOffset",
  "spotlightRadius",
  "stepId",
  "steps",
  "targetTimeout",
  "translations",
])

export const splitProps = createSplitProps<Partial<TourProps>>(props)
