export interface ThemeToken {
  /** Without the leading dashes: color-text-primary. */
  name: string
  value: string
  purpose: string
  usedBy: string
}

/**
 * Custom properties of a theme file with the comment above each one. A comment also covers the
 * declarations that follow it, up to the next comment. The first declaration of a name wins,
 * which leaves out density, layer and accessibility overrides.
 */
export function parseTokens(css: string): Map<string, ThemeToken> {
  const tokens = new Map<string, ThemeToken>()
  let purpose = ''
  let usedBy = ''
  for (const match of css.matchAll(/\/\*([\s\S]*?)\*\/|--([\w-]+)\s*:\s*([^;]+);/g)) {
    const [, comment, name, value] = match
    if (comment !== undefined) {
      const text = comment.includes('───') ? '' : comment.replace(/\s+/g, ' ').trim()
      ;[purpose = '', usedBy = ''] = text.split(/\s*Used by:?\s+/)
    } else if (!tokens.has(name!)) {
      tokens.set(name!, { name: name!, value: value!.replace(/\s+/g, ' ').trim(), purpose, usedBy })
    }
  }
  return tokens
}

export interface PaletteStep {
  name: string
  step: string
  value: string
}

/** Palette ramps by family: `--color-info-275` is step 275 of `info`. */
export function parsePalette(css: string): Map<string, PaletteStep[]> {
  const families = new Map<string, PaletteStep[]>()
  for (const { name, value } of parseTokens(css).values()) {
    const [, family, step] = name.match(/^color-(.+)-(\d+)$/) ?? []
    if (!family || !step) continue
    if (!families.has(family)) families.set(family, [])
    families.get(family)!.push({ name, step, value })
  }
  return families
}

/** Matches names against space-separated patterns, where * stands for any text. */
export function matchNames(names: Iterable<string>, patterns: string) {
  const tests = patterns
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((pattern) => new RegExp(`^${pattern.replace(/^--/, '').replaceAll('*', '.*')}$`))
  return [...names].filter((name) => tests.some((test) => test.test(name)))
}
