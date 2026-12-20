import fs from 'node:fs'
import { anatomy, cssGuide, type Override } from './anatomy.ts'
import { recipe } from './recipes.ts'
import ts from 'typescript-parser'
import { variants, sizes } from '../button/src/common/variants.ts'

const read = (file: string) => fs.readFileSync(file, 'utf8')
const write = (file: string, body: string) => fs.writeFileSync('dist/' + file, body)
const registry: { items: { name: string }[] } = JSON.parse(read('../../registry.json'))
const catalog = new Map(
  Array.from(read('catalog.md').matchAll(/^- \*\*(\w+)\*\* (.+)$/gm), (m) => [m[1], m[2]]),
)
const style = read('../styles/README.md')
function excerpt(from: string, to: string) {
  const start = style.indexOf(from)
  const end = style.indexOf(to, start)
  if (start < 0 || end <= start) throw Error('Missing styling guide section: ' + from)
  return style.slice(start, end)
}
const { version } = JSON.parse(read('package.json'))
const code = (text: string) => '`' + text + '`'
const fence = (lang: string, source: string) => '```' + lang + '\n' + source.trim() + '\n```'
const additional: Record<string, [props: string, example: string, usage: string]> = {
  ClientOnly: [
    'children render after mount. fallback fills the initial render.',
    '<ClientOnly><p>Ready to use browser features.</p></ClientOnly>',
    'Wrap only the browser-dependent subtree. Keep the fallback close to the mounted size. Defer browser API access until the child mounts.',
  ],
  DownloadTrigger: [
    'fileName, mimeType and data are required. data can be a string, Blob, File or a function that supplies it.',
    '<DownloadTrigger fileName="notes.txt" mimeType="text/plain" data="Meeting notes">Save notes</DownloadTrigger>',
    'Choose a filename matching the MIME type. Supply a function for data that must be fresh when the user requests the download.',
  ],
  EnvironmentProvider: [
    'value accepts a root node or a function returning one. Omit it to use the current document.',
    '<EnvironmentProvider value={() => document}><button type="button">Continue</button></EnvironmentProvider>',
    'Wrap the components that share the same document. Resolve the host after it mounts. For overlays, check that Portal targets the correct document.',
  ],
  FocusTrap: [
    'disabled suspends trapping. initialFocus, fallbackFocus and returnFocusOnDeactivate control focus transitions.',
    '<FocusTrap disabled={true}><button type="button">Continue</button></FocusTrap>',
    'Enable trapping only while the region is active. Set initial focus to a usable control and restore focus on exit. Dialog already manages modal focus.',
  ],
  Format: [
    'value is the number to format. Pass Intl.NumberFormat options such as style and currency.',
    '<Format value={1234.5} style="currency" currency="EUR" />',
    'Use Format for numbers. For other values choose Format.Byte, Format.Time or Format.RelativeTime. Place LocaleProvider above the group to share formatting conventions.',
  ],
  Frame: [
    'title labels the iframe. head supplies additional head content. onMount and onUnmount follow the frame lifecycle.',
    '<Frame title="Print preview"><p>Invoice</p></Frame>',
    'Pass a meaningful title and put frame-specific styles in head. Use the mount lifecycle to coordinate access to the child document.',
  ],
  Highlight: [
    'text is the complete string. query accepts a string or an array of search terms.',
    '<Highlight text="Components you own" query="own" />',
    'Give text the complete visible label and query the search input. Keep selection keyed by the original item value when highlighting results.',
  ],
  LocaleProvider: [
    'locale accepts a BCP 47 language tag. Descendants inherit the locale and direction.',
    '<LocaleProvider locale="ar"><p lang="ar" dir="rtl">مرحبا</p></LocaleProvider>',
    'Group content by language. Set locale and direction together and keep localized Format components within the provider.',
  ],
  Portal: [
    'container selects the mount target. disabled keeps children inline.',
    '<Portal><p role="status">Saved</p></Portal>',
    'Use the default target for document-wide overlays or choose a mounted container for a scoped theme. Ensure the target inherits the same CSS tokens.',
  ],
}
function properties(tree: ts.SourceFile, name: string, overrides: Override[]) {
  const file = tree.fileName
  const props = tree.statements.find(
    (s): s is ts.InterfaceDeclaration =>
      ts.isInterfaceDeclaration(s) && s.name.text === name + 'Props',
  )
  if (!props) throw Error('Missing public props: ' + file)
  const lines: string[] = []
  function describe(members: ts.NodeArray<ts.TypeElement>, prefix = '') {
    for (const member of members) {
      if (!ts.isPropertySignature(member) || !member.type) continue
      const key = prefix + member.name.getText()
      const doc = ts.getJSDocCommentsAndTags(member).find(ts.isJSDoc)
      const comment = typeof doc?.comment === 'string' ? doc.comment.replace(/\s+/g, ' ') : ''
      const type = member.type.getText().replace(/\s+/g, ' ')
      if (prefix) overrides.push({ key: member.name.getText(), type, comment })
      const label = code(key) + (member.questionToken ? '' : ' (required)')
      const detail = prefix && comment ? comment : code(type) + (comment ? ' — ' + comment : '')
      if (key === 'parts' && ts.isTypeLiteralNode(member.type)) {
        lines.push('\n## Parts\n')
        describe(member.type.members, 'parts.')
      } else lines.push('- ' + label + ' — ' + detail)
    }
  }
  if (name === 'Button') {
    lines.push(
      '- ' + code('variant') + ' — ' + Object.keys(variants).map(code).join(', '),
      '- ' +
        code('size') +
        ' — ' +
        Object.keys(sizes).map(code).join(', ') +
        '. Inline buttons follow the surrounding text size.',
      '- ' + code('loading') + ' — Keep focus but ignore clicks while an action is pending.',
      '- ' + code('backdrop') + ' — Add a hover and press background to an inline button.',
    )
  }
  describe(props.members)
  for (const clause of props.heritageClauses ?? []) {
    for (const type of clause.types) {
      const inherited = tree.statements.find(
        (s) => ts.isInterfaceDeclaration(s) && s.name.text === type.getText(),
      )
      if (inherited && ts.isInterfaceDeclaration(inherited)) describe(inherited.members)
    }
  }
  if (!lines.length) throw Error('No props in ' + file)
  return lines.join('\n')
}

const descriptions: Record<string, string> = {
  object: 'Use the assembled component.',
  parts: 'Customize individual parts.',
  slots: 'Supply custom content.',
  basic: 'Minimal usage.',
}
for (const framework of ['react', 'svelte']) {
  const react = framework === 'react'
  const extension = react ? 'tsx' : 'svelte'
  const docs: Record<string, string> = {}
  for (const file of [
    'instructions.md',
    ...fs
      .readdirSync('templates/guides')
      .sort()
      .map((file) => 'guides/' + file),
  ]) {
    docs[file] = read('templates/' + file).replaceAll('{{framework}}', framework)
  }
  docs['guides/themes.md'] =
    '# Themes\n\nInstall spark-theme-default or spark-theme-modern from the configured registry. Import one theme globally from the installed components CSS directory so portals inherit the same tokens.\n\n' +
    excerpt('To make a project theme', 'To distribute another theme') +
    excerpt('## Dark tokens', '## Why')
  docs['guides/styling.md'] =
    '# Styling\n\n' +
    style.split('\n')[2] +
    '\n\nStyle the stable .spark-* selectors or pass ' +
    code(react ? 'className' : 'class') +
    ' to the appropriate part. Preserve data-state and ARIA attributes.\n\n' +
    excerpt('## Why', '## Maintenance').replaceAll('./components/css/', '<components>/css/')
  const items = registry.items.filter((i) => i.name.endsWith('-' + framework))
  if (!items.length) throw Error('No registry entries: ' + framework)
  for (const item of items) {
    const slug = item.name.slice(0, -framework.length - 1)
    const name =
      slug
        .split('-')
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join('') + (['locale', 'environment'].includes(slug) ? 'Provider' : '')
    const summary = catalog.get(name)
    if (!summary) throw Error('Add guidance in catalog.md for ' + name)
    const src = '../' + slug + '/src/'
    const entry = src + (react ? 'react.tsx' : 'svelte.ts')
    const base = 'components/' + slug + '/'
    if (!docs['guides/pattern-' + slug + '.md'])
      throw Error('Add a usage pattern in templates/guides/pattern-' + slug + '.md')
    const statement = `import { ${name} } from '{{ui}}/${slug}'`
    const reference = `Check ${code(name + 'Props')} in your installed ${code('{{ui}}/' + slug)} entry (${react ? 'index.tsx' : 'index.ts'}) for the complete local API.`
    const tree = ts.createSourceFile(entry, read(entry), ts.ScriptTarget.Latest, true)
    const overrides: Override[] = []
    const props = additional[name]?.[0] ?? properties(tree, name, overrides)
    docs[base + 'props.md'] = `# ${name} props\n\n${reference}\n\n${props}\n`
    const samples: Record<string, string> = {}
    if (additional[name]) {
      const markup = additional[name][1]
      samples.basic = react
        ? `${statement}\n\nexport default function Example() {\n  return (${markup})\n}`
        : `<script lang="ts">\n  ${statement}\n</script>\n\n${markup}`
    } else {
      for (const file of fs.readdirSync(src + 'examples').sort()) {
        if (!file.endsWith('.' + extension)) continue
        samples[file.split('.')[0]] = read(src + 'examples/' + file)
          .replace(
            'pnpm dlx shadcn@latest add @spark/clipboard-',
            'shadcn add @spark-ui/clipboard-',
          )
          .replaceAll('@/components/ui/', '{{ui}}/')
          .replace(/@spark\/([\w-]+)\/svelte\.ts/g, '{{ui}}/$1')
      }
    }
    if (!Object.keys(samples).length) throw Error('Missing example for ' + item.name)
    const quick = recipe(name, slug, react)
    if (!quick && !additional[name]) throw Error('Add minimal usage in recipes.ts for ' + name)
    const basic = quick?.basic ?? samples.basic
    const parts = anatomy(tree, framework, name, overrides, samples.parts)
    if (parts) docs[base + 'parts.md'] = parts
    const css = cssGuide(src, slug, name, react, overrides, samples.object ?? '')
    if (css) docs[base + 'css.md'] = css
    docs[base + 'usage.md'] =
      `# ${name} usage\n\n${quick?.usage ?? additional[name][2]}\n\n${reference}\n\n` +
      `For the interaction pattern, responsibilities and verification, see ${code('guide pattern-' + slug)}.\n`
    docs[base + 'README.md'] =
      `# ${name}\n\n${summary}\n\n${fence(extension, basic)}\n\n${quick?.supplied ?? props}\n\nRegistry item: ${code(item.name)}. See ${code('guide installation')} if missing.\n`
    for (const [id, sample] of Object.entries(samples)) {
      for (const [, dependency] of sample.matchAll(/\{\{ui\}\}\/([\w-]+)/g)) {
        if (!items.some((i) => i.name === dependency + '-' + framework))
          throw Error('Unknown example dependency: ' + dependency)
      }
      docs[base + 'examples/' + id + '.md'] =
        `# ${name} / ${id}\n\n${descriptions[id] ?? id}\n\n${fence(extension, sample)}\n`
    }
  }
  for (const [file, body] of Object.entries(docs)) {
    if (/@spark\/|@\/components\/ui|coder\.intranet/.test(body))
      throw Error('Workspace references in ' + framework + ' ' + file)
  }
  write(framework + '.json', JSON.stringify(docs))
  console.log(`${framework}: ${items.length} components, ${Object.keys(docs).length} documents`)
}
for (const file of ['agent.md', 'skill.md', 'project.md']) write(file, read('templates/' + file))
write('cli.mjs', read('dist/cli.mjs').replace('__SPARK_VERSION__', version))
fs.chmodSync('dist/bin.mjs', 0o755)
