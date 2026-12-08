import { HSBColor } from "./hsb-color.ts";
import { HSLColor } from "./hsl-color.ts";
import { nativeColorMap } from "./native-color.ts";
import { RGBColor } from "./rgb-color.ts";
import type { ColorType } from "./types.ts";

export const parseColor = (value: string): ColorType => {
  if (nativeColorMap.has(value)) {
    return parseColor(nativeColorMap.get(value)!)
  }

  const result = RGBColor.parse(value) || HSBColor.parse(value) || HSLColor.parse(value)

  if (!result) {
    const error = new Error("Invalid color value: " + value)
    Error.captureStackTrace?.(error, parseColor)
    throw error
  }

  return result
}

export const normalizeColor = (v: string | ColorType) => {
  return typeof v === "string" ? parseColor(v) : v
}
