import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { ItemProps } from "./tags-input.types.ts";
import type { TagsInputProps } from "./tags-input.types.ts";

export const props = createProps<TagsInputProps>()([
  "addOnPaste",
  "allowDuplicates",
  "allowOverflow",
  "autoFocus",
  "blurBehavior",
  "delimiter",
  "dir",
  "disabled",
  "editable",
  "form",
  "getRootNode",
  "id",
  "ids",
  "inputValue",
  "invalid",
  "max",
  "maxLength",
  "name",
  "onFocusOutside",
  "onHighlightChange",
  "onInputValueChange",
  "onInteractOutside",
  "onPointerDownOutside",
  "onValueChange",
  "onValueInvalid",
  "placeholder",
  "required",
  "readOnly",
  "sanitizeValue",
  "translations",
  "validate",
  "value",
  "defaultValue",
  "defaultInputValue",
])

export const splitProps = createSplitProps<Partial<TagsInputProps>>(props)

export const itemProps = createProps<ItemProps>()(["index", "disabled", "value"])

export const splitItemProps = createSplitProps<ItemProps>(itemProps)
