#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { createHash, randomUUID } from 'node:crypto'
import {
  config,
  local,
  read,
  folder,
  findRoot,
  main,
  version,
  type Config,
  type Options,
} from './cli.mjs'

type Files = Record<string, string>
type Integrations = Record<string, { checksum: string; separator: string; created: boolean }>
type Manifest = {
  format: 1
  framework: string
  docs: string
  cli: string
  files: Files
  agents: Integrations
}
const hash = (text: string) =>
  createHash('sha256').update(text.replaceAll('\r\n', '\n')).digest('hex')
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'
const optional = (root: string, file: string) =>
  fs.existsSync(local(root, file)) ? read(root, file) : undefined
type Changes = Map<string, string | undefined>
function commit(changes: Changes) {
  for (const [target, body] of changes) {
    if (body === undefined) {
      fs.unlinkSync(target)
      continue
    }
    fs.mkdirSync(path.dirname(target), { recursive: true })
    const temp = target + '.' + randomUUID() + '.tmp'
    fs.writeFileSync(temp, body, { flag: 'wx' })
    try {
      fs.renameSync(temp, target)
    } finally {
      fs.rmSync(temp, { force: true })
    }
  }
}

function snapshot(settings: Config): Files {
  if (!/^[a-zA-Z0-9_@#.$/-]+$/.test(settings.ui))
    throw Error('Invalid ui alias in spark.json or components.json')
  const docs: Files = JSON.parse(read(import.meta.dirname, settings.framework + '.json'))
  for (const file of Object.keys(docs))
    docs[file] = docs[file].replaceAll('{{ui}}', () => settings.ui)
  docs['cli.mjs'] = read(import.meta.dirname, 'cli.mjs')
  return docs
}
function syncDocs(dir: string, docs: Files, manifest: Manifest, changes: Changes, log: string[]) {
  // Check only managed paths, never infer ownership from a directory scan.
  for (const file of new Set([...Object.keys(manifest.files), ...Object.keys(docs)])) {
    if (!/^(?:cli\.mjs|instructions\.md|(?:components|guides)\/.+\.md)$/.test(file))
      throw Error('Unexpected managed path: ' + file)
    const previous = manifest.files[file]
    const incoming = docs[file]
    const current = optional(dir, file)
    const checksum = incoming === undefined ? undefined : hash(incoming)
    if (checksum) manifest.files[file] = checksum
    else delete manifest.files[file]
    if (current === incoming || previous === checksum) continue
    if (current === undefined && previous) {
      log.push('Keep deletion ' + file)
    } else if (current === undefined || hash(current) === previous) {
      changes.set(local(dir, file), incoming)
      log.push((incoming === undefined ? 'Remove ' : previous ? 'Update ' : 'Add ') + file)
    } else if (incoming !== undefined) {
      const conflict = 'incoming/' + checksum!.slice(0, 12) + '/' + file
      if (optional(dir, conflict) === undefined) changes.set(local(dir, conflict), incoming)
      log.push(
        `Conflict: kept ${file}. Merge ${folder}/${conflict} manually, then remove the reviewed copy.`,
      )
    } else log.push('Keep customized ' + file)
  }
}

const begin = '<!-- BEGIN:spark-ui -->'
const end = '<!-- END:spark-ui -->'
function agents(
  root: string,
  install: boolean,
  owned: Integrations,
  changes: Changes,
  log: string[],
) {
  const claude = optional(root, 'CLAUDE.md') ?? ''
  const nested = optional(root, '.claude/CLAUDE.md') ?? ''
  const importsAgents = /^\s*@(?:\.\/|\.\.\/)?AGENTS\.md\s*$/m.test(claude + '\n' + nested)
  const names = [
    'spark-ui',
    'spark-ui-documentation',
    'spark-ui-component-parts',
    'spark-ui-patterns',
  ]
  const templates = new Map<string, string>()
  for (const name of names) {
    const source =
      name === 'spark-ui'
        ? read(import.meta.dirname, 'skill.md')
        : read(path.dirname(import.meta.dirname), 'skills/' + name + '/SKILL.md')
    for (const agent of ['.agents', '.claude'])
      templates.set(agent + '/skills/' + name + '/SKILL.md', source)
  }
  const targets = ['AGENTS.md', 'CLAUDE.md', '.claude/CLAUDE.md', ...templates.keys()]
  const chosen = claude || !nested ? 'CLAUDE.md' : '.claude/CLAUDE.md'
  for (const file of targets) {
    const skill = file.endsWith('SKILL.md')
    if (
      !owned[file] &&
      (!install || (!skill && file !== 'AGENTS.md' && (file !== chosen || importsAgents)))
    )
      continue
    const existing = optional(root, file)
    const old = existing ?? ''
    const state = owned[file]
    const start = old.indexOf(begin)
    const stop = old.indexOf(end)
    const block = skill ? old : old.slice(start, stop + end.length)
    const template =
      templates.get(file) ?? begin + '\n' + read(import.meta.dirname, 'agent.md') + end
    if (state) {
      if (hash(block) !== state.checksum || (!skill && (start < 0 || stop < start))) {
        log.push('Keep edited integration ' + file)
        continue
      }
    } else if (skill ? fs.existsSync(local(root, file)) : start >= 0 || stop >= 0) {
      log.push('Keep existing integration ' + file)
      continue
    }
    const separator = state?.separator ?? (old ? (old.endsWith('\n') ? '\n' : '\n\n') : '')
    const created = state?.created ?? existing === undefined
    let updated: string
    if (install) {
      updated = state
        ? old.replace(block, () => template)
        : old + separator + template + (skill ? '' : '\n')
      owned[file] = { checksum: hash(template), separator, created }
    } else {
      // Remove only Spark's own separator and block. Preserve edits on either side.
      const inserted = separator + block + (skill ? '' : '\n')
      updated = old.replace(old.includes(inserted) ? inserted : block, '')
      delete owned[file]
    }
    if (updated !== old) {
      changes.set(local(root, file), created && !updated.trim() ? undefined : updated)
      log.push((install ? 'Install ' : 'Remove ') + file)
    }
  }
}

function maintain(cwd: string, action: string, args: string[], flags: Options) {
  const setup = action === 'setup'
  if (
    action === 'agents'
      ? args.length !== 1 || !['install', 'remove'].includes(args[0])
      : args.length !== 0
  )
    throw Error(
      'Usage: spark-llm setup --framework react|svelte [--agents] | update [--dry-run] | agents install|remove',
    )
  if (!setup && (flags.agents || flags.framework))
    throw Error('Use --agents and --framework with setup.')
  const root = setup ? cwd : findRoot(cwd)
  const dir = local(root, folder)
  const changes: Changes = new Map()
  const log: string[] = []
  let settings: Config
  let manifest: Manifest
  if (setup) {
    const framework = flags.framework
    if (framework !== 'react' && framework !== 'svelte')
      throw Error('Choose --framework react or --framework svelte.')
    if (fs.existsSync(dir) && fs.readdirSync(dir).length)
      throw Error('Existing .spark-ui directory. Use spark-llm update or agents install.')
    const ui = JSON.parse(optional(root, 'components.json') ?? '{}')?.aliases?.ui
    settings = {
      framework,
      ui: typeof ui === 'string' && ui ? ui.replace(/\/$/, '') : 'YOUR_UI_ALIAS',
    }
    if (settings.ui === 'YOUR_UI_ALIAS')
      log.push('No UI alias configured. Set ui in .spark-ui/spark.json and run spark-llm update.')
    manifest = { format: 1, framework, cli: version, docs: version, files: {}, agents: {} }
    changes.set(local(dir, 'spark.json'), json(settings))
    changes.set(local(dir, 'project.md'), read(import.meta.dirname, 'project.md'))
  } else {
    settings = config(dir)
    manifest = JSON.parse(read(dir, 'manifest.json'))
    if (manifest.format !== 1 || manifest.framework !== settings.framework)
      throw Error('Incompatible snapshot format or framework.')
  }
  if (action !== 'agents') {
    syncDocs(dir, snapshot(settings), manifest, changes, setup ? [] : log)
    manifest.cli = manifest.docs = version
    if (setup)
      log.push(
        `Prepared ${settings.framework} documentation in ${dir}. Run node .spark-ui/cli.mjs init`,
      )
  }
  if (flags.agents || action === 'agents')
    agents(root, setup || args[0] === 'install', manifest.agents, changes, log)
  const encoded = json(manifest)
  if (optional(dir, 'manifest.json') !== encoded) changes.set(local(dir, 'manifest.json'), encoded)
  if (!flags['dry-run']) commit(changes)
  return { content: (flags['dry-run'] ? 'Preview only\n' : '') + (log.join('\n') || 'Up to date.') }
}
main(maintain)
