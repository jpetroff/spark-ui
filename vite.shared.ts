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

/**
 * Files the dev servers refuse to send. Vite serves the whole repository, so this adds crash dumps
 * and local configuration to its defaults. A bare `core.*` would also block modules like `core.js`.
 */
export const fsDeny = [
  '.env',
  '.env.*',
  '*.{crt,pem}',
  '**/.git/**',
  'core.+([0-9])',
  '*.local.json',
  '.import.lock.json',
  'Dockerfile.local',
]
