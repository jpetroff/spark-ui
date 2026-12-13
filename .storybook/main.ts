import type { StorybookConfig } from '@storybook/react-vite'
import { readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Fail fast on a mistyped STORYBOOK_THEME or STORYBOOK_THEMES; see .storybook/themes.ts.
const themesDir = fileURLToPath(new URL('../packages/themes/src/', import.meta.url))
const available = readdirSync(themesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(`${themesDir}${entry.name}/index.css`))
  .map((entry) => entry.name)
const requested = (process.env.STORYBOOK_THEMES ?? '')
  .split(',')
  .map((name) => name.trim())
  .filter(Boolean)
const selected = process.env.STORYBOOK_THEME?.trim()
const unknown = [...requested, ...(selected ? [selected] : [])].filter(
  (name) => !available.includes(name),
)
if (unknown.length) {
  throw new Error(
    `Unknown Storybook theme: ${unknown.join(', ')}. Available: ${available.join(', ')}`,
  )
}
if (selected && requested.length && !requested.includes(selected)) {
  throw new Error(`STORYBOOK_THEME=${selected} is not listed in STORYBOOK_THEMES`)
}

const config: StorybookConfig = {
  stories: ['../src/docs/**/*.mdx', '../packages/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  storySorts: [{ method: 'alphabetical' }],
}

export default config
