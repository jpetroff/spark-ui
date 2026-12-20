import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test, type TestContext } from 'node:test'
import { readDocumentation } from './content.ts'

function fixture(t: TestContext) {
  const root = fs.mkdtempSync(path.join(import.meta.dirname, 'fixture-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const file = (name: string) => path.join(root, name)
  function write(name: string, body: string) {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true })
    fs.writeFileSync(file(name), body)
  }
  write('shared/instructions.md', '# Spark UI\n\nSelected framework: {{framework}}.\n')
  write('shared/guides/pattern-input.md', '# Enter a value\n\nKeep the label visible.\n')
  for (const framework of ['react', 'svelte']) {
    for (const page of ['README', 'usage', 'props'])
      write(`${framework}/components/input/${page}.md`, `# Input ${page}\n\n${framework} text.\n`)
    write(`${framework}/components/input/examples/object.md`, '# Input example\n\nAn example.\n')
  }
  return { root, file, write }
}

test('Markdown edits are packaged verbatim without implementation or example source files', (t) => {
  const { root, write } = fixture(t)
  const file = 'components/input/examples/object.md'
  const body =
    '# Custom input\n\nAn independently maintained example.\n\n```tsx\n' +
    'import { Input } from \'{{ui}}/input\'\n<Input name="custom" />\n```\n'
  write('react/' + file, body)
  write('react/notes.txt', 'Not documentation')
  let docs = readDocumentation(root, 'react', ['input'])
  assert.equal(docs[file], body)
  assert.equal(docs['instructions.md'], '# Spark UI\n\nSelected framework: react.\n')
  assert.equal(docs['components/input/usage.md'], '# Input usage\n\nreact text.\n')
  assert.ok(!('notes.txt' in docs))
  const edited = body.replace('custom', 'changed')
  write('react/' + file, edited)
  docs = readDocumentation(root, 'react', ['input'])
  assert.equal(docs[file], edited)
  const svelte = readDocumentation(root, 'svelte', ['input'])
  assert.equal(svelte[file], '# Input example\n\nAn example.\n')
  assert.equal(svelte['instructions.md'], '# Spark UI\n\nSelected framework: svelte.\n')
})

test('incomplete or conflicting Markdown fails before packaging', async (t) => {
  const cases: [string, (source: ReturnType<typeof fixture>) => void, RegExp][] = [
    [
      'missing tier',
      ({ file }) => fs.unlinkSync(file('react/components/input/props.md')),
      /Missing documentation.*props\.md/,
    ],
    [
      'missing examples',
      ({ file }) => fs.rmSync(file('react/components/input/examples'), { recursive: true }),
      /Missing examples/,
    ],
    [
      'missing pattern',
      ({ file }) => fs.unlinkSync(file('shared/guides/pattern-input.md')),
      /Missing documentation.*pattern-input/,
    ],
    [
      'duplicate page',
      ({ write }) => write('shared/components/input/README.md', '# Duplicate\n\nDuplicate page.\n'),
      /Duplicate documentation/,
    ],
    [
      'unregistered component',
      ({ write }) =>
        write('react/components/unknown/README.md', '# Unknown\n\nUnknown component.\n'),
      /Unknown react component/,
    ],
    [
      'unregistered import',
      ({ write }) =>
        write('react/components/input/usage.md', "# Input\n\nImport '{{ui}}/unknown'.\n"),
      /Unknown component import/,
    ],
    [
      'workspace import',
      ({ write }) =>
        write('react/components/input/usage.md', "# Input\n\nImport '@spark/input/react.tsx'.\n"),
      /Workspace references/,
    ],
    [
      'missing heading',
      ({ write }) => write('react/components/input/usage.md', 'Only a paragraph.\n'),
      /Missing document heading/,
    ],
  ]
  for (const [name, change, error] of cases)
    await t.test(name, (t) => {
      const source = fixture(t)
      change(source)
      assert.throws(() => readDocumentation(source.root, 'react', ['input']), error)
    })
})
