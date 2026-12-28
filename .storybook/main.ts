import type { StorybookConfig } from '@storybook/react-vite'
import { readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { coderHosts } from '../coder-hosts.ts'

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
  // Builds get published, so they leave out the landing page story: it bundles PP Mori, which is
  // not an open font. scripts/storybook-release.ts fails the build if the font gets in anyway.
  stories: (_, { configType }) => [
    '../src-display/docs/**/*.mdx',
    configType === 'PRODUCTION'
      ? '../packages/**/!(mesh).stories.@(ts|tsx)'
      : '../packages/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: { builder: { viteConfigPath: '.storybook/vite.config.ts' } },
  },
  core: { disableTelemetry: true, disableProjectJson: true, allowedHosts: coderHosts(6006) },
  // Lists the licenses of bundled npm packages; scripts/storybook-release.ts adds the rest.
  // Storybook ignores `build` in .storybook/vite.config.ts, so it is set here.
  viteFinal: (config) => ({
    ...config,
    build: { ...config.build, license: { fileName: 'licenses/npm.md' } },
  }),
  storySorts: [{ method: 'alphabetical' }],
}

export default config
