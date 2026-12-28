export const colorFormats = ['HEX', 'RGB', 'HSL', 'OKLCH'] as const
export type ColorFormat = (typeof colorFormats)[number]

/** Red, green and blue from 0 to 255, alpha from 0 to 1. */
export type Rgba = [number, number, number, number]

/** Reads `#rrggbb`, and the `rgb()` and `color(srgb …)` forms that getComputedStyle returns. */
export function parseCssColor(value: string): Rgba | undefined {
  const hex = value.match(/^#([\da-f]{6})$/i)?.[1]
  if (hex) {
    const number = parseInt(hex, 16)
    return [number >> 16, (number >> 8) & 255, number & 255, 1]
  }
  const numbers = value
    .replace(/^color\(srgb/, '')
    .match(/-?[\d.]+(e-?\d+)?/g)
    ?.map(Number)
  if (!numbers || numbers.length < 3 || !/^(rgba?\(|color\(srgb )/.test(value)) return
  const scale = value.startsWith('color(') ? 255 : 1
  const [r, g, b] = numbers as [number, number, number]
  return [r * scale, g * scale, b * scale, numbers[3] ?? 1]
}

const round = (value: number, digits = 0) => Number(value.toFixed(digits))

function toHsl(red: number, green: number, blue: number) {
  const [r, g, b] = [red / 255, green / 255, blue / 255]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const range = max - min
  const lightness = (max + min) / 2
  if (range === 0) return [0, 0, lightness * 100] as const
  const hue =
    max === r ? ((g - b) / range + 6) % 6 : max === g ? (b - r) / range + 2 : (r - g) / range + 4
  return [hue * 60, (range / (1 - Math.abs(2 * lightness - 1))) * 100, lightness * 100] as const
}

const toLinear = (channel: number) => {
  const value = channel / 255
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

/** Björn Ottosson's OKLab matrices: https://bottosson.github.io/posts/oklab/ */
function toOklch(red: number, green: number, blue: number) {
  const [r, g, b] = [toLinear(red), toLinear(green), toLinear(blue)]
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bAxis = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const chroma = Math.hypot(a, bAxis)
  // A gray has no hue; its leftover rounding error would print a random one.
  const hue = chroma < 0.0005 ? 0 : ((Math.atan2(bAxis, a) * 180) / Math.PI + 360) % 360
  return [lightness, chroma, hue] as const
}

export function formatColor([r, g, b, alpha]: Rgba, format: ColorFormat) {
  const suffix = alpha < 1 ? ` / ${round(alpha, 3)}` : ''
  if (format === 'HEX') {
    const bytes = alpha < 1 ? [r, g, b, alpha * 255] : [r, g, b]
    return '#' + bytes.map((byte) => Math.round(byte).toString(16).padStart(2, '0')).join('')
  }
  if (format === 'RGB') return `rgb(${round(r)} ${round(g)} ${round(b)}${suffix})`
  if (format === 'HSL') {
    const [hue, saturation, lightness] = toHsl(r, g, b)
    return `hsl(${round(hue, 1)} ${round(saturation, 1)}% ${round(lightness, 1)}%${suffix})`
  }
  const [lightness, chroma, hue] = toOklch(r, g, b)
  return `oklch(${round(lightness, 3)} ${round(chroma, 3)} ${round(hue, 1)}${suffix})`
}

const luminance = ([r, g, b]: Rgba) =>
  0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)

/** WCAG contrast ratio of a color on an opaque surface. */
export function contrast(color: Rgba, surface: Rgba) {
  const alpha = color[3]
  const mix = (index: 0 | 1 | 2) => color[index] * alpha + surface[index] * (1 - alpha)
  const [a, b] = [luminance([mix(0), mix(1), mix(2), 1]), luminance(surface)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/** Black or white, whichever reads better on the color. */
export const readableOn = (color: Rgba) =>
  contrast([0, 0, 0, 1], color) > contrast([255, 255, 255, 1], color) ? '#000' : '#fff'
