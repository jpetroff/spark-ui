import { createProps } from "@spark/shared/common/zag/types/index.ts";
import type { IndicatorProps } from "./clipboard.types.ts";
import type { ClipboardProps } from "./clipboard.types.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";

export const props = createProps<ClipboardProps>()([
  "getRootNode",
  "id",
  "ids",
  "value",
  "defaultValue",
  "timeout",
  "onStatusChange",
  "onValueChange",
  "translations",
])
export const contextProps = createSplitProps<ClipboardProps>(props)

export const indicatorProps = createProps<IndicatorProps>()(["copied"])
export const splitIndicatorProps = createSplitProps<IndicatorProps>(indicatorProps)
