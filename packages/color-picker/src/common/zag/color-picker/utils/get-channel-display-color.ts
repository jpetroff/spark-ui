import { parseColor } from "@spark/shared/common/zag/color-utils/parse-color.ts";
import { type Color } from "@spark/shared/common/zag/color-utils/color.ts";
import { type ColorChannel } from "@spark/shared/common/zag/color-utils/types.ts";

export function getChannelDisplayColor(color: Color, channel: ColorChannel) {
  switch (channel) {
    case "hue":
      return parseColor(`hsl(${color.getChannelValue("hue")}, 100%, 50%)`)
    case "lightness":
    case "brightness":
    case "saturation":
    case "red":
    case "green":
    case "blue":
      return color.withChannelValue("alpha", 1)
    case "alpha": {
      return color
    }
    default:
      throw new Error("Unknown color channel: " + channel)
  }
}
