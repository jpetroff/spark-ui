import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { DateInputProps } from "./date-input.types.ts";
import type { HiddenInputProps } from "./date-input.types.ts";
import type { LabelProps } from "./date-input.types.ts";
import type { SegmentGroupProps } from "./date-input.types.ts";
import type { SegmentProps } from "./date-input.types.ts";
import type { SegmentsProps } from "./date-input.types.ts";

export const props = createProps<DateInputProps>()([
  "createCalendar",
  "dir",
  "disabled",
  "format",
  "getRootNode",
  "id",
  "ids",
  "invalid",
  "isDateUnavailable",
  "locale",
  "max",
  "min",
  "name",
  "form",
  "onFocusChange",
  "onPlaceholderChange",
  "onValueChange",
  "readOnly",
  "required",
  "selectionMode",
  "timeZone",
  "translations",
  "value",
  "defaultValue",
  "hourCycle",
  "hideTimeZone",
  "granularity",
  "shouldForceLeadingZeros",
  "allSegments",
  "formatter",
  "placeholderValue",
  "defaultPlaceholderValue",
])

export const splitProps = createSplitProps<Partial<DateInputProps>>(props)

export const segmentProps = createProps<SegmentProps>()(["segment", "index"])
export const splitSegmentProps = createSplitProps<SegmentProps>(segmentProps)

export const segmentGroupProps = createProps<SegmentGroupProps>()(["index"])
export const splitSegmentGroupProps = createSplitProps<SegmentGroupProps>(segmentGroupProps)

export const segmentsProps = createProps<SegmentsProps>()(["index"])
export const splitSegmentsProps = createSplitProps<SegmentsProps>(segmentsProps)

export const labelProps = createProps<LabelProps>()(["index"])
export const splitLabelProps = createSplitProps<LabelProps>(labelProps)

export const hiddenInputProps = createProps<HiddenInputProps>()(["index", "name"])
export const splitHiddenInputProps = createSplitProps<HiddenInputProps>(hiddenInputProps)
