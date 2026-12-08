import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { IndicatorProps } from "./carousel.types.ts";
import type { ItemProps } from "./carousel.types.ts";
import type { CarouselProps } from "./carousel.types.ts";

export const props = createProps<CarouselProps>()([
  "dir",
  "getRootNode",
  "id",
  "ids",
  "loop",
  "page",
  "defaultPage",
  "onPageChange",
  "orientation",
  "slideCount",
  "slidesPerPage",
  "slidesPerMove",
  "spacing",
  "padding",
  "autoplay",
  "allowMouseDrag",
  "inViewThreshold",
  "translations",
  "snapType",
  "autoSize",
  "onDragStatusChange",
  "onAutoplayStatusChange",
])
export const splitProps = createSplitProps<Partial<CarouselProps>>(props)

export const indicatorProps = createProps<IndicatorProps>()(["index", "readOnly"])
export const splitIndicatorProps = createSplitProps<IndicatorProps>(indicatorProps)

export const itemProps = createProps<ItemProps>()(["index", "snapAlign"])
export const splitItemProps = createSplitProps<ItemProps>(itemProps)
