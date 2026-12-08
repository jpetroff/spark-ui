import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { TimerProps } from "./timer.types.ts";

export const props = createProps<TimerProps>()([
  "autoStart",
  "countdown",
  "getRootNode",
  "id",
  "ids",
  "interval",
  "onComplete",
  "onTick",
  "startMs",
  "targetMs",
  "translations",
])

export const splitProps = createSplitProps<Partial<TimerProps>>(props)
