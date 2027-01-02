/*
 * Builds the local registry into public/r/, which `pnpm dev` serves. Its items link to the
 * address this machine is reached at, and that address never goes into a tracked file.
 * `pnpm build` makes the public registry instead; see scripts/release.ts.
 */
import { coderHosts } from '../coder-hosts.ts'
import { buildRegistry } from './vendor/import.ts'

const [host] = coderHosts(5173)
if (host) process.env.REGISTRY_BASE_URL ||= `https://${host}/r`
buildRegistry()
