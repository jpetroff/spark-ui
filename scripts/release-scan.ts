/* Checks that keep private details out of published builds. */
import { readdirSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const privateSuffix = /\.(?:intranet|internal|corp|local|lan|home|localhost)$/i

/** The domain of the Coder deployment this runs in, if any. Workspace hosts are below it. */
const coderDomain = () =>
  process.env.CODER_AGENT_URL ? new URL(process.env.CODER_AGENT_URL).hostname : undefined

/** Returns the public registry URL, or throws when consumers could not or should not use it. */
export function publicRegistryUrl(value: string | undefined): string {
  const help = 'Set it to the public registry URL, such as https://your-domain.example/r'
  if (!value) throw new Error(`REGISTRY_BASE_URL is not set. ${help}`)
  const url = URL.parse(value)
  if (url?.protocol !== 'https:') throw new Error(`REGISTRY_BASE_URL must use https. ${help}`)
  const host = url.hostname
  const coder = coderDomain()
  if (
    !host.includes('.') ||
    /^[\d.]+$/.test(host) ||
    privateSuffix.test(host) ||
    (coder && (host === coder || host.endsWith(`.${coder}`)))
  )
    throw new Error(`REGISTRY_BASE_URL points to a private host: ${host}. ${help}`)
  if (!/\/r\/?$/.test(url.pathname)) throw new Error(`REGISTRY_BASE_URL must end in /r. ${help}`)
  return value.replace(/\/+$/, '')
}

const forbiddenFiles = [/(^|\/)project\.json$/, /\.map$/, /(^|\/)\.env/, /(^|\/)core\.\d+$/]
const forbiddenText = (): [string, RegExp | string][] => {
  const coder = coderDomain()
  return [
    ['local path', root.replace(/\/$/, '')],
    ['home directory', `${homedir()}/`],
    ...(coder ? [['Coder hostname', coder] as [string, string]] : []),
    ['internal hostname', /\.intranet\b|https?:\/\/[\w.-]+\.(?:internal|corp)\b/i],
    ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
    ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{22})/],
    ['AWS key', /\bAKIA[0-9A-Z]{16}\b/],
    ['Google API key', /\bAIza[\w-]{35}/],
    ['Slack token', /\bxox[abprs]-[\w-]{10}/],
    ['API secret', /\bsk-[A-Za-z0-9_-]{32}/],
    ['source map', /[#@] sourceMappingURL=/],
  ]
}

/** Throws if a build holds anything that must stay private; returns the number of files read. */
export function assertPublishable(
  out: string,
  extra: { files?: RegExp[]; text?: [string, RegExp | string][] } = {},
): number {
  const files = readdirSync(out, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
  const names = [...forbiddenFiles, ...(extra.files ?? [])]
  const patterns = [...forbiddenText(), ...(extra.text ?? [])]
  const problems: string[] = []
  for (const file of files) {
    const name = relative(out, file)
    if (names.some((pattern) => pattern.test(name))) problems.push(`${name}: forbidden file`)
    const text = readFileSync(file, 'latin1')
    for (const [label, pattern] of patterns) {
      if (typeof pattern === 'string' ? text.includes(pattern) : pattern.test(text))
        problems.push(`${name}: contains ${label}`)
    }
  }
  if (problems.length) {
    const more = problems.length > 20 ? `\n  and ${problems.length - 20} more` : ''
    throw new Error(
      `Do not publish ${relative(root, out)}/:\n  ${problems.slice(0, 20).join('\n  ')}${more}`,
    )
  }
  return files.length
}
