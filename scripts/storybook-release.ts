/*
 * Prepares storybook-static/ for publishing and fails if it holds anything that must stay
 * private. `pnpm storybook:build` runs it after `storybook build`; see README.md,
 * "Publishing Storybook".
 */
import { createHash } from 'node:crypto'
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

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

const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name))

const forbiddenFiles = [/PP-?Mori/i, /(^|\/)project\.json$/, /\.map$/, /(^|\/)\.env/]
const forbiddenText: [string, RegExp | string][] = [
  ['PP Mori', /PP ?Mori|PangramPangram/i],
  ['local path', root.replace(/\/$/, '')],
  ['home directory', `${homedir()}/`],
  ['internal hostname', /\.intranet\b|https?:\/\/[\w.-]+\.(?:internal|corp)\b/i],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{22})/],
  ['AWS key', /\bAKIA[0-9A-Z]{16}\b/],
  ['Google API key', /\bAIza[\w-]{35}/],
  ['Slack token', /\bxox[abprs]-[\w-]{10}/],
  ['API secret', /\bsk-[A-Za-z0-9_-]{32}/],
  ['source map', /[#@] sourceMappingURL=/],
]

const problems: string[] = []
for (const file of files) {
  const name = relative(out, file)
  if (forbiddenFiles.some((pattern) => pattern.test(name))) problems.push(`${name}: forbidden file`)
  const text = readFileSync(file, 'latin1')
  for (const [label, pattern] of forbiddenText) {
    if (typeof pattern === 'string' ? text.includes(pattern) : pattern.test(text)) {
      problems.push(`${name}: contains ${label}`)
    }
  }
}
if (problems.length) {
  console.error(`Do not publish storybook-static/:\n  ${problems.join('\n  ')}`)
  process.exit(1)
}
console.log(`storybook-static/ is ready to publish: ${files.length} files checked.`)
