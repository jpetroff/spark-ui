/*
 * Builds the public site into dist/: the landing page, and the registry at /r/. `pnpm build`
 * runs it. The registry is built apart from public/r/, whose items link to this machine.
 * `--check-url` only validates REGISTRY_BASE_URL, so a wrong value fails before the type check.
 */
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'vite'
import { assertPublishable, publicRegistryUrl } from './release-scan.ts'
import { buildRegistry, root } from './vendor/import.ts'

async function release() {
  process.env.REGISTRY_BASE_URL = publicRegistryUrl(process.env.REGISTRY_BASE_URL)
  if (process.argv.includes('--check-url')) return

  const output = '.cache/registry-release'
  const registry = join(root, output, 'public/r')
  rmSync(join(root, output), { recursive: true, force: true })
  execFileSync('pnpm', ['exec', 'shadcn', 'build', '--output', registry], {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  buildRegistry({ output })

  const out = join(root, 'dist')
  await build({ root, build: { copyPublicDir: false } })
  const files = join(root, 'public')
  if (existsSync(files))
    cpSync(files, out, { recursive: true, filter: (file) => file !== join(files, 'r') })
  renameSync(registry, join(out, 'r'))

  console.log(`dist/ is ready to publish: ${assertPublishable(out)} files checked.`)
}

try {
  await release()
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
