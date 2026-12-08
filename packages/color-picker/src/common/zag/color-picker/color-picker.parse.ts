import { parseColor } from "@spark/shared/common/zag/color-utils/parse-color.ts";
import { type Color } from "@spark/shared/common/zag/color-utils/color.ts";

export const parse = (colorString: string): Color => {
  return parseColor(colorString)
}
