import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript-parser'
import { parse as parseSvelte } from 'svelte/compiler'

const read = (file: string) => fs.readFileSync(file, 'utf8')
const parse = (file: string) => ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true)
const code = (value: string) => '`' + value + '`'
const unique = (values: string[]) => [...new Set(values)]
const list = (values: string[]) => unique(values).map(code).join(', ')

// A compound component attaches either an explicit object or a namespace re-export.
function compounds(tree: ts.SourceFile, framework: string) {
  const result = new Map<string, string[]>()
  const aliases = new Map<string, string>()
  for (const statement of tree.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
      continue
    for (const declaration of statement.declarationList.declarations) {
      const call = declaration.initializer
      if (!call || !ts.isCallExpression(call) || call.expression.getText() !== 'Object.assign')
        continue
      const name = declaration.name.getText()
      const attached = call.arguments[1]
      const members: string[] = []
      if (ts.isObjectLiteralExpression(attached)) {
        for (const member of attached.properties) {
          if (!ts.isPropertyAssignment(member))
            throw Error('Check compound member: ' + member.getText())
          const key = member.name.getText()
          members.push(key)
          aliases.set(member.initializer.getText(), name + '.' + key)
        }
      } else {
        const dir = path.join(path.dirname(tree.fileName), framework, 'ark')
        const index = parse(path.join(dir, 'index.ts'))
        const exported = index.statements.find(
          (s): s is ts.ExportDeclaration =>
            ts.isExportDeclaration(s) &&
            !!s.exportClause &&
            ts.isNamespaceExport(s.exportClause) &&
            s.exportClause.name.text === name,
        )
        if (!exported?.moduleSpecifier || !ts.isStringLiteral(exported.moduleSpecifier))
          throw Error('Check namespace: ' + name)
        const namespace = parse(path.join(dir, exported.moduleSpecifier.text))
        for (const line of namespace.statements) {
          if (
            !ts.isExportDeclaration(line) ||
            line.isTypeOnly ||
            !line.exportClause ||
            !ts.isNamedExports(line.exportClause)
          )
            continue
          for (const item of line.exportClause.elements) {
            if (!item.isTypeOnly && /^[A-Z]/.test(item.name.text)) members.push(item.name.text)
          }
        }
        for (const key of members) aliases.set(attached.getText() + '.' + key, name + '.' + key)
      }
      if (!members.length) throw Error('No attached components found: ' + name)
      result.set(name, members)
    }
  }
  return { result, aliases }
}

// Keep the hierarchy of public primitives in the working example. Ignore layout
// elements and repeated rows, which can otherwise dominate a parts lookup.
function nesting(sample: string, framework: string, exports: Map<string, string[]>) {
  const edges = new Map<string, Set<string>>()
  function visit(tag: string, parent: string) {
    const [owner, member] = tag.split('.')
    if (!member || !exports.has(owner)) return parent
    if (!exports.get(owner)?.includes(member)) throw Error('Missing primitive: ' + tag)
    const children = edges.get(parent) ?? new Set()
    children.add(tag)
    edges.set(parent, children)
    return tag
  }
  if (framework === 'react') {
    function walk(node: ts.Node, parent: string) {
      const tag = ts.isJsxElement(node)
        ? node.openingElement.tagName
        : ts.isJsxSelfClosingElement(node)
          ? node.tagName
          : undefined
      const next = tag ? visit(tag.getText(), parent) : parent
      ts.forEachChild(node, (child) => walk(child, next))
    }
    walk(ts.createSourceFile('example.tsx', sample, ts.ScriptTarget.Latest, true), '')
  } else {
    function walk(node: unknown, parent: string) {
      if (!node || typeof node !== 'object') return
      const current =
        'type' in node && node.type === 'Component' && 'name' in node
          ? visit(String(node.name), parent)
          : parent
      for (const child of Object.values(node)) walk(child, current)
    }
    walk(parseSvelte(sample, { modern: true }).fragment, '')
  }
  return [...edges]
    .filter(([parent]) => parent)
    .map(
      ([parent, children]) =>
        '- ' + code(parent) + ' → ' + list([...children].map((tag) => tag.split('.')[1])),
    )
}

export type Override = { key: string; type: string; comment: string }

export function anatomy(
  tree: ts.SourceFile,
  framework: string,
  name: string,
  overrides: Override[],
  sample: string | undefined,
) {
  const { result, aliases } = compounds(tree, framework)
  if (!result.size) {
    if (overrides.length) throw Error('Review customization API in ' + tree.fileName)
    return
  }
  const lines = [`# ${name} parts`, '']
  if (overrides.length) {
    const composition =
      framework === 'react'
        ? tree.text
        : read(
            path.join(
              path.dirname(tree.fileName),
              tree.text.match(/from '(\.\/svelte\/[^']+-composition\.svelte)'/)![1],
            ),
          )
    lines.push(
      'Pass overrides through ' +
        code('parts') +
        ' on ' +
        code(name) +
        '. Conditional parts render only when their content or option is enabled.',
      '',
    )
    for (const { key, type, comment } of overrides) {
      const target = type.match(/typeof ([\w.]+)/)?.[1]
      const api = target
        ? (aliases.get(target) ?? target)
        : key === 'control' && name === 'Input'
          ? 'Input.Control'
          : /^(SpanProps|MenuSlotProps)$/.test(type)
            ? 'span'
            : type
      if (!composition.includes('parts.' + key) && !composition.includes('parts?.' + key))
        throw Error('Check forwarding of ' + name + '.parts.' + key + ' in ' + tree.fileName)
      lines.push('- ' + code('parts.' + key) + ' → ' + code(api) + (comment ? ' — ' + comment : ''))
    }
    lines.push('')
  } else lines.push('This export has no parts prop. Use the attached components directly.', '')
  lines.push('## Custom composition', '')
  for (const [owner, members] of result)
    lines.push('- ' + code(owner) + ' exposes ' + list(members))
  if (sample) {
    const structure = nesting(sample, framework, result)
    if (structure.length)
      lines.push('', 'Nesting in the parts example (layout wrappers omitted)', '', ...structure)
    lines.push(
      '',
      'Use the complete example for custom markup. Preserve state, labels, form controls and positioning wrappers.',
    )
  } else if (name === 'Format')
    lines.push(
      '',
      'Use ' +
        code('<Format.Byte value={2048} />') +
        ' for bytes. The assembled export formats numbers.',
    )
  return lines.join('\n') + '\n'
}

export function cssGuide(
  src: string,
  slug: string,
  name: string,
  react: boolean,
  overrides: Override[],
  sample: string,
) {
  const css = (file: string) =>
    fs.existsSync(file) ? read(file).replace(/\/\*[\s\S]*?\*\//g, '') : ''
  const functional = css(src + 'functional.css')
  const theme = ['default', 'modern']
    .map((id) => css('../themes/src/' + id + '/components/' + slug + '.css'))
    .join('\n')
  const all = functional + '\n' + theme
  const selectors = unique(
    all.match(/\.spark-[\w-]+|\[data-(?:scope|part|slot|combo)=[^\]]+\]/g) ?? [],
  )
  const states = unique(
    all.match(/\[(?:data-(?!(?:scope|part|slot|combo)=)|aria-)[\w-]+(?:=[^\]]+)?\]/g) ?? [],
  )
  const tokens = unique(Array.from(theme.matchAll(/var\((--[\w-]+)/g), (m) => m[1]))
  const prop = react ? 'className' : 'class'
  const fallback: Record<string, string> = {
    Button: 'button',
    Avatar: 'root',
    DateInput: 'control',
    DatePicker: 'content',
    FileUpload: 'dropzone',
    NumberInput: 'input',
    PasswordInput: 'input',
    PinInput: 'input',
    RatingGroup: 'control',
    Select: 'trigger',
    SignaturePad: 'control',
    TagsInput: 'control',
  }
  const key =
    overrides.find((o) =>
      new RegExp('\\b' + o.key + '\\s*:\\s*\\{[^{}]*\\b' + prop + '\\s*:').test(sample),
    )?.key ?? fallback[name]
  if (key && !overrides.some((o) => o.key === key))
    throw Error('Unknown CSS override: ' + name + '.' + key)
  if (!key && !selectors.length && !tokens.length) return
  const lines = [`# ${name} CSS`, '']
  if (key)
    lines.push(
      'For one instance pass ' +
        code(`parts={{ ${key}: { ${prop}: 'custom-${slug}' } }}`) +
        ' on ' +
        code(name) +
        '.',
      '',
    )
  if (selectors.length)
    lines.push('Selector hooks include ' + list(selectors.slice(0, 12)) + '.', '')
  if (states.length)
    lines.push(
      'Match existing states such as ' +
        list(states.slice(0, 6)) +
        '. Let the component manage the attributes.',
      '',
    )
  if (tokens.length)
    lines.push(
      'Theme rules reference ' + list(tokens.slice(0, 6)) + '. Prefer scoped overrides.',
      '',
    )
  const rules = unique(Array.from(functional.matchAll(/^\s*([a-z][\w-]*)\s*:/gm), (m) => m[1]))
  if (rules.length)
    lines.push(
      'Keep functional CSS enabled. It sets ' + list(rules.slice(0, 6)) + ' for this component.',
      '',
    )
  return lines.join('\n')
}
