import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import semver from 'semver'
import { format, resolveConfig } from 'prettier'
import { resolveSourceImport, syncAliases } from './aliases.ts'
import { componentStarters, renderTemplate } from './templates.ts'
import { startOperation, saveOperation, failOperation, generationOptions } from './ledger.ts'
import {
  Graph,
  Snapshot,
  frameworkRoot,
  hash,
  key,
  relative,
  rewriteModules,
  type Framework,
} from './graph.ts'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const lockPath = 'vendor.lock.json'
export const json = (file: string) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))
export const write = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
  fs.writeFileSync(path.join(root, file), content)
}
export const stringify = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`
async function formatConfig(file: string, content: string) {
  const filepath = path.join(root, file)
  return format(content, { ...(await resolveConfig(filepath)), filepath })
}
export function constraints(values: string[]) {
  let sets = ['*']
  for (const value of [...new Set(values)].sort()) {
    const next = new semver.Range(value).set.map((set) => set.map((c) => c.value).join(' ') || '*')
    sets = sets
      .flatMap((a) => next.map((b) => `${a} ${b}`))
      .filter((range) => {
        const min = semver.minVersion(range)
        return min && semver.satisfies(min, range)
      })
  }
  if (!sets.length) throw new Error(`Incompatible external ranges: ${values.join(', ')}`)
  return new semver.Range(sets.join(' || ')).range || '*'
}
export async function generate(
  names: string[],
  options: {
    ark?: string
    zag?: string
    apply?: boolean
    baseline?: boolean
    onDiagnostic?: (level: 'warning', message: string) => void
    onUpstream?: (upstream: Record<string, { commit: string }>) => void
    onReport?: (report: Record<string, any>) => void
  } = {},
) {
  const old = fs.existsSync(path.join(root, lockPath)) ? json(lockPath) : undefined
  const components = [...new Set([...(old?.components ?? []), ...names])].sort() as string[]
  if (
    !components.length ||
    components.some((name) => !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name))
  )
    throw new Error('Provide valid lowercase component names')
  const ark = new Snapshot(
    path.resolve(root, process.env.ARK_SOURCE ?? '../ark'),
    options.ark ?? old?.upstream.ark.commit ?? 'HEAD',
  )
  const zag = new Snapshot(
    path.resolve(root, process.env.ZAG_SOURCE ?? '../zag'),
    options.zag ?? old?.upstream.zag.commit ?? 'HEAD',
  )
  options.onUpstream?.({ ark: { commit: ark.commit }, zag: { commit: zag.commit } })
  if (
    old &&
    !options.baseline &&
    (old.upstream.ark.commit !== ark.commit || old.upstream.zag.commit !== zag.commit)
  )
    throw new Error('Use update-upstream to advance upstream revisions')
  const graph = new Graph(ark, zag)
  const entries: Record<
    string,
    {
      component: string
      framework: Framework
      root: string
      files: string[]
      dependencies: string[]
    }
  > = {}
  for (const component of components)
    for (const framework of ['react', 'svelte'] as const) {
      const file = [
        `${frameworkRoot(framework)}/components/${component}/index.ts`,
        `${frameworkRoot(framework)}/providers/${component}/index.ts`,
      ].find((file) => ark.files.has(file))
      if (!file) {
        const message = `No ${framework} implementation for ${component} at ${ark.commit}`
        console.warn(message)
        options.onDiagnostic?.('warning', message)
        continue
      }
      const id = graph.visit({ repo: 'ark', file })
      entries[`${component}-${framework}`] = {
        component,
        framework,
        root: id,
        files: graph.closure(id),
        dependencies: [],
      }
    }
  for (const name of names)
    if (!Object.values(entries).some((e) => e.component === name))
      throw new Error(
        `No upstream implementation found for ${name}; existing native components are not replaced`,
      )
  for (const entry of Object.values(entries)) {
    const external: Record<string, string[]> = {}
    for (const id of entry.files)
      for (const [name, range] of Object.entries(graph.nodes.get(id)!.external))
        (external[name] ??= []).push(range)
    entry.dependencies = Object.entries(external)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, ranges]) => `${name}@${constraints(ranges)}`)
  }
  const output = new Map<string, string>()
  const files: Record<string, any> = {}
  for (const [id, node] of [...graph.nodes].sort(([a], [b]) => a.localeCompare(b))) {
    output.set(node.destination, node.content)
    files[id] = {
      destination: node.destination,
      upstreamHash: hash(graph.snapshots[node.source.repo].read(node.source.file)),
      generatedHash: hash(node.content),
      dependencies: node.dependencies,
      external: node.external,
    }
  }
  for (const repo of ['ark', 'zag'] as const)
    output.set(
      `packages/shared/src/licenses/${repo}-LICENSE`,
      graph.snapshots[repo].read('LICENSE'),
    )
  const starters: Record<string, string> = {}
  for (const { component, framework, root: entryRoot } of Object.values(entries)) {
    const file = `packages/${component}/src/${framework === 'react' ? 'react.tsx' : 'svelte.ts'}`
    const composition = `packages/${component}/src/svelte/${component}-composition.svelte`
    Object.assign(
      starters,
      componentStarters({
        component,
        framework,
        entry: graph.nodes.get(entryRoot)!.destination,
        content: graph.nodes.get(entryRoot)!.content,
        // Existing Svelte barrels stay barrels; only new assemblies need a helper file.
        assemble:
          framework === 'react' ||
          old?.starters.includes(composition) ||
          (!old?.starters.includes(file) && !fs.existsSync(path.join(root, file))),
      }),
    )
  }
  const manifest = {
    version: 1,
    importerVersion: 2,
    upstream: {
      ark: { commit: ark.commit, version: graph.packages.get('@ark-ui/react')!.manifest.version },
      zag: { commit: zag.commit, version: graph.packages.get('@zag-js/core')!.manifest.version },
    },
    components,
    entries,
    files,
    starters: Object.keys(starters).sort(),
  }
  // Refuse destructive regeneration of customization. Baseline regeneration is explicitly isolated.
  const removed: string[] = []
  for (const oldFile of Object.values(old?.files ?? {}) as any[]) {
    const absolute = path.join(root, oldFile.destination)
    if (!options.baseline && output.has(oldFile.destination) && !fs.existsSync(absolute))
      throw new Error(
        `Locally deleted source ${oldFile.destination}; use the upstream merge workflow`,
      )
    if (
      fs.existsSync(absolute) &&
      hash(fs.readFileSync(absolute, 'utf8')) !== oldFile.generatedHash &&
      !options.baseline &&
      output.get(oldFile.destination) !== fs.readFileSync(absolute, 'utf8')
    )
      throw new Error(
        `Local customization in ${oldFile.destination}; use the upstream merge workflow`,
      )
    if (!output.has(oldFile.destination)) removed.push(oldFile.destination)
  }
  for (const [file, content] of output)
    if (
      !Object.values(old?.files ?? {}).some((owned: any) => owned.destination === file) &&
      !file.includes('/licenses/') &&
      fs.existsSync(path.join(root, file)) &&
      fs.readFileSync(path.join(root, file), 'utf8') !== content
    )
      throw new Error(`Refusing to replace existing file ${file}`)
  const configs = new Map<string, string>()
  for (const file of [...output.keys(), ...Object.keys(starters)]) {
    const name = /^packages\/([^/]+)\/src\//.exec(file)?.[1]
    const config = `packages/${name}/tsconfig.json`
    if (name && !configs.has(config) && !fs.existsSync(path.join(root, config)))
      configs.set(config, await formatConfig(config, renderTemplate('tsconfig.json')))
  }
  const changed = [...output, ...configs]
    .filter(
      ([file, content]) =>
        !fs.existsSync(path.join(root, file)) ||
        fs.readFileSync(path.join(root, file), 'utf8') !== content,
    )
    .map(([file]) => file)
  const report = {
    components,
    commits: manifest.upstream,
    files: output.size,
    shared: [...output.keys()].filter((p) => p.startsWith('packages/shared/')).length,
    changed,
    removed,
    dependencies: Object.fromEntries(
      Object.entries(entries).map(([name, e]) => [name, e.dependencies]),
    ),
  }
  console.log(stringify(report))
  options.onReport?.(report)
  if (!options.apply) return manifest
  for (const [file, content] of output) write(file, content)
  for (const file of removed) fs.rmSync(path.join(root, file), { force: true })
  for (const [file, content] of Object.entries(starters))
    if (!fs.existsSync(path.join(root, file))) write(file, content)
  for (const [file, content] of configs) write(file, content)
  syncAliases(root)
  write(
    'tsconfig.json',
    await formatConfig('tsconfig.json', fs.readFileSync(path.join(root, 'tsconfig.json'), 'utf8')),
  )
  write(lockPath, stringify(manifest))
  return manifest
}

// Install path relative to the consumer's `ui` alias. Shared runtime and utilities live under `_spark/`.
export function installed(file: string) {
  const result = file
    .replace(/^packages\/utils\/src\//, '_spark/utils/')
    .replace(/^packages\/([^/]+)\/src\//, (_, name) => `${name === 'shared' ? '_spark' : name}/`)
  return result.replace(/\/react\.tsx$/, '/index.tsx').replace(/\/svelte\.ts$/, '/index.ts')
}
const themeSource = /^packages\/themes\/src\//
// React and Svelte items share one `shadcn` layout: `registry:file` targets prefixed with a
// `components.json` alias. Themes are optional and set up separately, so they install beside
// `ui/` in `<components alias>/css/<theme>/`.
export function registryFile(file: string) {
  return {
    type: 'registry:file',
    target: themeSource.test(file)
      ? `@components/${file.replace(themeSource, 'css/')}`
      : `@ui/${installed(file)}`,
  }
}
type RegistryTheme = {
  name: string
  type: string
  title?: string
  description?: string
  files: { path: string }[]
}

function registryThemes(items: RegistryTheme[]) {
  const themes = items.filter((item) => item.name.startsWith('spark-theme-'))
  for (const theme of themes) {
    const directory = `packages/themes/src/${theme.name.slice('spark-theme-'.length)}/`
    const files = new Set(theme.files.map((file) => file.path))
    if (!files.has(directory + 'index.css')) throw new Error(`Missing theme entry: ${theme.name}`)
    for (const file of files) {
      if (
        !file.startsWith(directory) ||
        path.posix.normalize(file) !== file ||
        !file.endsWith('.css')
      )
        throw new Error(`Invalid theme file: ${file}`)
      const css = fs.readFileSync(path.join(root, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
      for (const [rule] of css.matchAll(/@import\b[^;]*;/gi)) {
        const specifier = /^@import\s+(?:url\(\s*)?(['"])(.*?)\1/i.exec(rule)?.[2]
        const target =
          specifier && path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier))
        if (!specifier?.startsWith('.') || !target || !files.has(target))
          throw new Error(`Unresolved theme import in ${file}: ${rule}`)
      }
    }
  }
  return themes
}

// `shadcn add` always fetches `colors/<baseColor>.json` from its default registry, or from
// `REGISTRY_URL` when consumers point that at Spark. Spark items carry no color variables, so an
// empty base color satisfies it. Names cover shadcn 4.x and the older gray/slate.
const baseColors = ['neutral', 'gray', 'zinc', 'stone', 'slate', 'mauve', 'olive', 'mist', 'taupe']
const emptyBaseColor = {
  inlineColors: { light: {}, dark: {} },
  cssVars: { light: {}, dark: {} },
  cssVarsV4: { light: {}, dark: {} },
  inlineColorsTemplate: '',
  cssVarsTemplate: '',
}
// `output` (relative to the repo root) redirects every generated file, e.g. for tests that must
// not touch the served `public/r`.
export function buildRegistry({ output }: { output?: string } = {}) {
  if (!fs.existsSync(path.join(root, lockPath))) return
  const emit = (file: string, content: string) =>
    write(output ? path.join(output, file) : file, content)
  const lock = json(lockPath)
  const paths = syncAliases(root, true)
  const sourceFiles = Object.values(lock.files).map((f: any) => f.destination) as string[]
  const licenses = [
    'packages/shared/src/licenses/ark-LICENSE',
    'packages/shared/src/licenses/zag-LICENSE',
  ]
  const catalog = json('registry.json')
  const native = catalog.items.filter(
    (item: any) => item.meta?.framework === 'react' || item.meta?.framework === 'svelte',
  ) as any[]
  const themes = registryThemes(catalog.items)
  const stylingFiles = ['functional-tokens.css', 'helpers.css', 'index.css', 'layers.css']
    .map((file) => `packages/styles/src/${file}`)
    .filter((file) => fs.existsSync(path.join(root, file)))
  const componentFiles = new Map(
    [...new Set(Object.values(lock.entries).map((entry: any) => entry.component as string))].map(
      (name) => [
        name,
        ['functional.css', `svelte/${name}-composition.svelte`]
          .map((file) => `packages/${name}/src/${file}`)
          .filter((file) => fs.existsSync(path.join(root, file))),
      ],
    ),
  )
  const loadsFoundation = (file: string) =>
    fs.readFileSync(path.join(root, file), 'utf8').includes('../../styles/src/index.css')
  const all = [
    ...new Set([
      ...sourceFiles,
      ...stylingFiles,
      ...[...componentFiles.values()].flat(),
      ...themes.flatMap((theme) => theme.files.map((file) => file.path)),
      ...lock.starters,
      ...licenses,
      ...native.flatMap((item) => item.files.map((file: any) => file.path)),
    ]),
  ].sort()
  // REGISTRY_BASE_URL wins; otherwise registry.json `homepage` + /r is the public base.
  const base = (
    process.env.REGISTRY_BASE_URL ||
    `${String(catalog.homepage || 'http://localhost:5173').replace(/\/+$/, '')}/r`
  ).replace(/\/+$/, '')
  if (!/^https?:\/\//.test(base))
    throw new Error(
      'Registry base URL (REGISTRY_BASE_URL or registry.json homepage) must be an absolute HTTP(S) URL',
    )
  const release = hash(
    JSON.stringify(lock) +
      '\0registry-v5\0' +
      JSON.stringify([native, themes]) +
      base +
      '\0' +
      all.map((file) => `${file}\0${fs.readFileSync(path.join(root, file), 'utf8')}`).join('\0'),
  ).slice(0, 20)
  const sourceName = (id: string) => `source-${hash(id).slice(0, 20)}`
  const fileEntry = (file: string, framework = 'react') => ({
    path: file,
    ...registryFile(file),
    content: rewriteModules(file, fs.readFileSync(path.join(root, file), 'utf8'), (specifier) => {
      const target = resolveSourceImport(file, specifier, paths)
      if (target === undefined) return specifier
      if (!all.includes(target))
        throw new Error(`Unresolved installed source ${file}: ${specifier}`)
      return relative(installed(file), installed(target))
    }),
  })
  // Imports of another package's item (such as Select importing list-item, or Input importing
  // Field's primitives) become a registry dependency on that item, so installing the importer
  // also installs its files. Generated items count too: their entry pulls every source they need.
  const nativeDependencies = (files: string[], framework: string) => {
    const names = new Set([
      ...native.map((item) => item.name as string),
      ...Object.keys(lock.entries),
    ])
    const found = new Set<string>()
    for (const file of files) {
      const own = /^packages\/([^/]+)\/src\//.exec(file)?.[1]
      rewriteModules(file, fs.readFileSync(path.join(root, file), 'utf8'), (specifier) => {
        const target = resolveSourceImport(file, specifier, paths)
        const owner = target && /^packages\/([^/]+)\/src\//.exec(target)?.[1]
        if (owner && owner !== own && names.has(`${owner}-${framework}`))
          found.add(`${owner}-${framework}`)
        return specifier
      })
    }
    return [...found].sort()
  }
  // npm packages the editable sources import themselves, such as the Tabler icons that assemblies
  // render by default, become item dependencies with the range from the root package.json.
  const rootDependencies: Record<string, string> = json('package.json').dependencies ?? {}
  const editableDependencies = (files: string[], declared: string[] = []) => {
    const found = new Map(
      declared.map((entry) => [entry.slice(0, entry.lastIndexOf('@')) || entry, entry]),
    )
    for (const file of files)
      rewriteModules(file, fs.readFileSync(path.join(root, file), 'utf8'), (specifier) => {
        if (resolveSourceImport(file, specifier, paths) !== undefined) return specifier
        const name = specifier.startsWith('@')
          ? specifier.split('/').slice(0, 2).join('/')
          : specifier.split('/')[0]!
        const range = rootDependencies[name]
        if (range && !found.has(name)) found.set(name, `${name}@${range}`)
        return specifier
      })
    return [...found.values()].sort()
  }
  const schema = 'https://ui.shadcn.com/schema'
  const generatedNames = new Set(Object.keys(lock.entries))
  const generated: any[] = []
  for (const framework of ['react', 'svelte']) {
    const items: any[] = []
    const dependency = (name: string) => `${base}/${release}/${framework}/${name}.json`
    const reachable = new Set<string>(
      Object.values(lock.entries)
        .filter((e: any) => e.framework === framework)
        .flatMap((e: any) => e.files),
    )
    for (const id of [...reachable].sort())
      items.push({
        name: sourceName(id),
        type: 'registry:lib',
        files: [fileEntry(lock.files[id].destination, framework)],
      })
    if (stylingFiles.length)
      items.push({
        name: 'spark-styles',
        type: 'registry:lib',
        files: stylingFiles.map((file) => fileEntry(file, framework)),
      })
    items.push(
      ...themes.map(({ files, ...theme }) => ({
        ...theme,
        files: files.map((file) => fileEntry(file.path, framework)),
      })),
    )
    items.push({
      name: 'upstream-licenses',
      type: 'registry:lib',
      files: licenses.map((file) => fileEntry(file, framework)),
    })
    for (const [name, entry] of Object.entries(lock.entries) as [string, any][]) {
      if (entry.framework !== framework) continue
      const starter = `packages/${entry.component}/src/${framework === 'react' ? 'react.tsx' : 'svelte.ts'}`
      const stylesheet = `packages/${entry.component}/src/styles.css`
      const editable = [
        starter,
        stylesheet,
        ...(componentFiles.get(entry.component) ?? []).filter(
          (file) => !file.includes('/svelte/') || framework === 'svelte',
        ),
      ]
      items.push({
        name,
        type: 'registry:lib',
        title: `${entry.component} (${framework})`,
        devDependencies: [
          '@types/node@^26.6.6',
          ...(framework === 'react' ? ['@types/react@^19.3.0', '@types/react-dom@^19.0.0'] : []),
        ],
        dependencies: editableDependencies(editable, entry.dependencies),
        registryDependencies: [
          ...entry.files.map((id: string) => sourceName(id)),
          'upstream-licenses',
          ...(loadsFoundation(stylesheet) ? ['spark-styles'] : []),
          ...nativeDependencies(editable, framework),
        ].map(dependency),
        files: editable.map((file) => fileEntry(file, framework)),
      })
    }
    items.push(
      ...native
        .filter((item) => item.meta.framework === framework)
        .map(({ files, ...item }) => {
          const sources = files.map((file: any) => file.path as string)
          const dependencies = [
            ...(sources.some(
              (file: string) => file.endsWith('/styles.css') && loadsFoundation(file),
            )
              ? ['spark-styles']
              : []),
            ...nativeDependencies(sources, framework),
          ]
          const packages = editableDependencies(sources, item.dependencies)
          return {
            ...item,
            ...(packages.length ? { dependencies: packages } : {}),
            ...(dependencies.length
              ? {
                  registryDependencies: [
                    ...(item.registryDependencies ?? []),
                    ...dependencies.map(dependency),
                  ],
                }
              : {}),
            files: sources.map((file: string) => fileEntry(file, framework)),
          }
        }),
    )
    // Public React and Svelte items join the root catalog (`shadcn` lists and builds from it).
    generated.push(
      ...items
        .filter(
          (item) =>
            generatedNames.has(item.name) ||
            (item.name === 'spark-styles' && framework === 'react'),
        )
        .map(({ files, ...item }) => ({
          ...item,
          files: files.map(({ content, ...file }: any) => file),
        })),
    )
    const registry = {
      $schema: `${schema}/registry.json`,
      name: `spark-ui-${framework}`,
      homepage: base.replace(/\/r$/, ''),
      items: items.map(({ files, ...item }) => ({
        ...item,
        files: files.map(({ content, ...file }: any) => file),
      })),
    }
    emit(`registry.${framework}.json`, stringify(registry))
    for (const item of items) {
      // Every file has an alias-prefixed `registry:file` target; one item type keeps them together.
      if (item.type !== 'registry:lib')
        throw new Error(`Registry item ${item.name} must be registry:lib (got ${item.type})`)
      const content = stringify({ $schema: `${schema}/registry-item.json`, ...item })
      emit(`public/r/${release}/${framework}/${item.name}.json`, content)
      if (!item.name.startsWith('source-')) {
        emit(`public/r/${framework}/${item.name}.json`, content)
        // `spark-styles` and themes are identical for both frameworks; the React copy is canonical.
        if (
          item.name !== 'upstream-licenses' &&
          (framework === 'react' ||
            (item.name !== 'spark-styles' && !item.name.startsWith('spark-theme-')))
        )
          emit(`public/r/${item.name}.json`, content)
      }
    }
  }
  catalog.items = [
    ...catalog.items.filter(
      (item: any) => !generatedNames.has(item.name) && item.name !== 'spark-styles',
    ),
    ...generated,
  ]
  // The root catalog is tracked, so generated items leave out their dependency URLs: those hold the
  // base URL and change with every release. Published catalogs and items keep them.
  emit(
    'registry.json',
    stringify({
      ...catalog,
      items: catalog.items.map((item: any) => {
        if (!generatedNames.has(item.name) && item.name !== 'spark-styles') return item
        const { registryDependencies, ...rest } = item
        return rest
      }),
    }),
  )
  // `shadcn build` copied the root catalog; replace it with the one whose URLs match this release.
  emit('public/r/registry.json', stringify({ ...catalog, homepage: base.replace(/\/r$/, '') }))
  for (const color of baseColors) emit(`public/r/colors/${color}.json`, stringify(emptyBaseColor))
  console.log(`Built React and Svelte registry release ${release}`)
}
export function verify() {
  const lock = json(lockPath)
  const catalog = json('registry.json')
  registryThemes(catalog.items)
  const paths = syncAliases(root, true)
  const files = new Set<string>([
    ...Object.values(lock.files).map((f: any) => f.destination),
    ...lock.starters,
    ...catalog.items.flatMap((item: any) => item.files.map((file: any) => file.path)),
    ...fs.readdirSync(path.join(root, 'packages')).flatMap((name) => {
      const dir = `packages/${name}/src`
      if (!fs.existsSync(path.join(root, dir))) return []
      const svelteDir = `${dir}/svelte`
      return [
        ...fs
          .readdirSync(path.join(root, dir))
          .filter((file) => file.endsWith('.css'))
          .map((file) => `${dir}/${file}`),
        ...(fs.existsSync(path.join(root, svelteDir))
          ? fs
              .readdirSync(path.join(root, svelteDir))
              .filter((file) => file.endsWith('-composition.svelte'))
              .map((file) => `${svelteDir}/${file}`)
          : []),
      ]
    }),
  ])
  for (const file of files) {
    const content = fs.readFileSync(path.join(root, file), 'utf8')
    rewriteModules(file, content, (specifier) => {
      if (/^(@ark-ui\/|@zag-js\/|\$lib\/|@spark-ui\/)/.test(specifier))
        throw new Error(`Unvendored import ${file}: ${specifier}`)
      const target = resolveSourceImport(file, specifier, paths)
      if (target !== undefined) {
        if (!files.has(target)) throw new Error(`Unresolved import ${file}: ${specifier}`)
        if (file.includes('/common/') && /\/(react|svelte)\//.test(target))
          throw new Error(`Framework dependency in common source: ${file}`)
      } else if (file.includes('/common/') && /^(react|react-dom|svelte)(\/|$)/.test(specifier))
        throw new Error(`Framework dependency in common source: ${file}`)
      return specifier
    })
  }
  console.log(`Verified ${files.size} editable source files`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [command, ...args] = process.argv.slice(2)
    if (command === 'import') {
      const names = args.filter((a) => !a.startsWith('--'))
      const apply = args.includes('--apply')
      const operation = apply ? startOperation('import', names) : undefined
      try {
        if (operation) operation.phase = 'generation'
        await generate(names, { apply, ...(operation ? generationOptions(operation) : {}) })
        if (operation) {
          operation.status = 'imported'
          operation.phase = 'done'
          saveOperation(operation)
        }
      } catch (error) {
        if (operation) failOperation(operation, error)
        throw error
      }
    } else if (command === 'registry') buildRegistry()
    else if (command === 'verify') verify()
    else throw new Error('Usage: import.ts import <component...> [--apply] | registry | verify')
  } catch (error) {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  }
}
