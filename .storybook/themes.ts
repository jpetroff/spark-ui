/*
 * Storybook theme switching.
 *
 * Every packages/themes/src/<name>/index.css is a theme. Each one is compiled to its own lazy
 * chunk and injected as a single <style> element, so only the selected theme is ever applied.
 *
 *   STORYBOOK_THEME=<name>          theme selected on load (default: "retro")
 *   STORYBOOK_THEMES=<a>,<b>,...    themes offered in the toolbar (default: all of them);
 *                                   with one name the toolbar is hidden and the theme is fixed
 *
 * Both are read by `pnpm storybook` and `pnpm storybook:build`. .storybook/main.ts rejects
 * unknown names before Storybook starts.
 */

const sources = import.meta.glob<string>('../packages/themes/src/*/index.css', {
  query: '?inline',
  import: 'default',
})

const loaders = new Map(
  Object.entries(sources).map(([path, load]) => [path.split('/').at(-2)!, load]),
)

function list(value: string | undefined) {
  return value
    ?.split(',')
    .map((name) => name.trim())
    .filter(Boolean)
}

/** Listed first in the toolbar, and selected when nothing else is. */
const defaultTheme = 'retro'

const available = [...loaders.keys()].sort((a, b) =>
  a === defaultTheme ? -1 : b === defaultTheme ? 1 : a.localeCompare(b),
)
const requested = list(import.meta.env.STORYBOOK_THEMES)

/** Themes offered in the toolbar, default first. */
export const themes = requested?.length ? requested.filter((name) => loaders.has(name)) : available

/** Theme applied when no toolbar or URL selection exists. */
export const initialTheme = (() => {
  const name = import.meta.env.STORYBOOK_THEME?.trim()
  if (name && themes.includes(name)) return name
  return themes.includes(defaultTheme) ? defaultTheme : themes[0]
})()

/**
 * The theme to show for a toolbar or URL selection. A name that is not offered, such as one
 * left in a URL after its theme directory was removed, falls back to the initial theme.
 */
export function resolveTheme(name: unknown): string {
  return typeof name === 'string' && themes.includes(name) ? name : initialTheme
}

const cache = new Map<string, Promise<string>>()
let latest: string | undefined

/** Loads a theme and makes it the only one applied. Resolves once its CSS is in the page. */
export async function applyTheme(name: string | undefined) {
  const theme = resolveTheme(name)
  latest = theme
  if (!cache.has(theme)) cache.set(theme, loaders.get(theme)!())
  const css = await cache.get(theme)!
  // A slower load must not overwrite a theme selected after it.
  if (latest !== theme) return

  let style = document.getElementById('spark-theme') as HTMLStyleElement | null
  if (!style) {
    style = document.createElement('style')
    style.id = 'spark-theme'
    document.head.append(style)
  }
  // Compare the CSS, not the name, so an edited theme file replaces its old copy on HMR.
  if (style.textContent !== css) style.textContent = css
  style.dataset.theme = theme
  document.documentElement.dataset.sparkTheme = theme
}
