import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { AreaProps } from "./color-picker.types.ts";
import type { ChannelProps } from "./color-picker.types.ts";
import type { SwatchProps } from "./color-picker.types.ts";
import type { SwatchTriggerProps } from "./color-picker.types.ts";
import type { TransparencyGridProps } from "./color-picker.types.ts";
import type { ColorPickerProps } from "./color-picker.types.ts";

export const props = createProps<ColorPickerProps>()([
  "closeOnSelect",
  "dir",
  "disabled",
  "format",
  "defaultFormat",
  "getRootNode",
  "id",
  "ids",
  "initialFocusEl",
  "inline",
  "name",
  "positioning",
  "onFocusOutside",
  "onFormatChange",
  "onInteractOutside",
  "onOpenChange",
  "onPointerDownOutside",
  "onValueChange",
  "onValueChangeEnd",
  "defaultOpen",
  "open",
  "positioning",
  "required",
  "readOnly",
  "value",
  "defaultValue",
  "invalid",
  "openAutoFocus",
])

export const splitProps = createSplitProps<Partial<ColorPickerProps>>(props)

export const areaProps = createProps<AreaProps>()(["xChannel", "yChannel"])
export const splitAreaProps = createSplitProps<AreaProps>(areaProps)

export const channelProps = createProps<ChannelProps>()(["channel", "orientation"])
export const splitChannelProps = createSplitProps<ChannelProps>(channelProps)

export const swatchTriggerProps = createProps<SwatchTriggerProps>()(["value", "disabled"])
export const splitSwatchTriggerProps = createSplitProps<SwatchTriggerProps>(swatchTriggerProps)

export const swatchProps = createProps<SwatchProps>()(["value", "respectAlpha"])
export const splitSwatchProps = createSplitProps<SwatchProps>(swatchProps)

export const transparencyGridProps = createProps<TransparencyGridProps>()(["size"])
export const splitTransparencyGridProps = createSplitProps<TransparencyGridProps>(transparencyGridProps)
