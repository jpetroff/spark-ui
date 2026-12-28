// The docs site loads the modern theme (see Docs.svelte), so its sources describe what readers see.
import colors from '../../../packages/themes/src/modern/colors.css?raw'
import tokensSource from '../../../packages/themes/src/modern/tokens.css?raw'
import { parsePalette, parseTokens } from './theme-source'

export const palette = parsePalette(colors)
export const tokens = parseTokens(tokensSource)

const paletteNames = new Set([...palette.values()].flat().map((step) => step.name))

/** `--color-x`, `var(--color-x)` and `color-x` all name the same token. */
export const tokenName = (name: string) => name.replace(/^var\(|\)$/g, '').replace(/^--/, '')
export const isToken = (name: string) => tokens.has(name) || paletteNames.has(name)
export const isColor = (name: string) => name.startsWith('color-')

/** What a token resolves to at `element`: a color, a pixel length, or its plain value. */
export function resolveToken(name: string, element: HTMLElement) {
  const probe = document.createElement('i')
  probe.style.cssText =
    'position: absolute; visibility: hidden; box-sizing: content-box; border: 0; padding: 0'
  element.append(probe)
  const style = getComputedStyle(probe)
  let value = style.getPropertyValue(`--${name}`).trim()
  if (isColor(name)) {
    probe.style.color = `var(--${name})`
    value = style.color
  } else if (/^(size|space|radius|blur|font-size|line-height)-/.test(name)) {
    probe.style.width = `var(--${name})`
    value = style.width
  }
  probe.remove()
  return value
}
