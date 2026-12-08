import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { NavigationMenuProps } from "./navigation-menu.types.ts";

export const props = createProps<NavigationMenuProps>()([
  "id",
  "dir",
  "getRootNode",
  "value",
  "defaultValue",
  "onValueChange",
  "openDelay",
  "closeDelay",
  "orientation",
  "ids",
  "disableClickTrigger",
  "disableHoverTrigger",
  "disablePointerLeaveClose",
  "translations",
])

export const splitProps = createSplitProps<Partial<NavigationMenuProps>>(props)
