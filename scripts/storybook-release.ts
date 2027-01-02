/*
 * Prepares storybook-static/ for publishing and fails if it holds anything that must stay
 * private. `pnpm storybook:build` runs it after `storybook build`; see README.md,
 * "Publishing Storybook".
 */
import { createHash } from 'node:crypto'
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { assertPublishable } from './release-scan.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const out = join(root, 'storybook-static')
const pages = ['index.html', 'iframe.html'].map((name) => join(out, name))

// Storybook accepts control messages from any site that opens the build, and those can put HTML
// in a story. Hashing the inline scripts keeps such HTML from running code.
const inlineScript = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g
const cspMeta = /<meta http-equiv="Content-Security-Policy"[^>]*>/
const hashes = new Set<string>()
const html = pages.map((page) => readFileSync(page, 'utf8').replace(cspMeta, ''))
for (const source of html) {
  for (const [, code] of source.matchAll(inlineScript)) {
    // The HTML parser normalizes line endings before the browser hashes a script.
    const normalized = code!.replace(/\r\n?/g, '\n')
    if (normalized) {
      hashes.add(`'sha256-${createHash('sha256').update(normalized).digest('base64')}'`)
    }
  }
}
const policy = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

pages.forEach((page, index) => {
  const hardened = html[index]!.replace(
    /<head>/,
    () => `<head><meta http-equiv="Content-Security-Policy" content="${policy}">`,
  ).replace(/<title>[^<]*<\/title>/, '<title>Spark UI</title>')
  if (!cspMeta.test(hardened)) throw new Error(`No <head> to add the policy to in ${page}`)
  writeFileSync(page, hardened)
})

// frame-ancestors is ignored in a <meta> tag, so only the header has it.
writeFileSync(
  join(out, '_headers'),
  `/*
  Content-Security-Policy: ${policy}; frame-ancestors 'self'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000
`,
)

const licenses = join(out, 'licenses')
const npmLicenses = join(licenses, 'npm.md')
if (!existsSync(npmLicenses)) throw new Error(`Vite did not write ${npmLicenses}`)
cpSync(join(root, 'packages/shared/src/licenses'), licenses, { recursive: true })
cpSync(join(root, 'src-display/fonts/OFL.txt'), join(licenses, 'fonts-OFL.txt'))

const checked = assertPublishable(out, {
  files: [/PP-?Mori/i],
  text: [['PP Mori', /PP ?Mori|PangramPangram/i]],
})
console.log(`storybook-static/ is ready to publish: ${checked} files checked.`)
