import { fileURLToPath } from 'node:url'
import type { UserConfig } from 'vite'
import { viteAliases } from './scripts/vendor/aliases.ts'
import tsconfig from './tsconfig.json' with { type: 'json' }

/** Source aliases for the landing, the display bench and Storybook, all read from tsconfig.json. */
export const resolve: UserConfig['resolve'] = {
  tsconfigPaths: true,
  alias: viteAliases(tsconfig.compilerOptions.paths, fileURLToPath(new URL('.', import.meta.url))),
  dedupe: ['react', 'react-dom'],
}
