import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test, type TestContext } from 'node:test'

const bin = path.join(import.meta.dirname, 'dist/bin.mjs')
const standalone = '.spark-ui/cli.mjs'
function fixture(t: TestContext) {
  const root = fs.mkdtempSync(path.join(import.meta.dirname, 'fixture-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const file = (name: string) => path.join(root, name)
  function write(name: string, body: string) {
    fs.mkdirSync(path.dirname(file(name)), { recursive: true })
    fs.writeFileSync(file(name), body)
  }
  function execute(script: string, args: string[], status = 0, cwd = root) {
    const result = spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8' })
    assert.equal(
      result.status,
      status,
      `${args.join(' ')}: ${result.stderr} ${result.stdout.slice(0, 200)}`,
    )
    return status ? result.stderr + result.stdout : result.stdout
  }
  const run = (...args: string[]) => execute(bin, args)
  const query = (...args: string[]) => execute(file(standalone), args)
  const read = (name: string) => fs.readFileSync(file(name), 'utf8')
  return { root, execute, read, write, file, run, query }
}

for (const framework of ['react', 'svelte']) {
  test(framework + ' catalog, local edits, shell-free execution and discovery', (t) => {
    const { root, execute, write, read, file, run, query } = fixture(t)
    write('components.json', JSON.stringify({ aliases: { ui: '$lib/ui' } }))
    run('setup', '--framework', framework)
    assert.deepEqual(fs.readdirSync(root), ['.spark-ui', 'components.json'])
    const items = JSON.parse(query('list', '--json')).items
    const registry = JSON.parse(
      fs.readFileSync(path.resolve(import.meta.dirname, '../../registry.json'), 'utf8'),
    )
    const expected = registry.items
      .map((i: { name: string }) => i.name)
      .filter((n: string) => n.endsWith('-' + framework))
      .sort()
    assert.deepEqual(
      items.map((item: { name: string }) => item.name + '-' + framework).sort(),
      expected,
    )
    for (const item of items) {
      const base = '.spark-ui/components/' + item.name
      const basic = read(base + '/README.md')
      assert.ok(basic.includes('$lib/ui/' + item.name))
      assert.ok(basic.length < 1000, 'Keep ' + item.name + ' concise')
      assert.ok(read(base + '/usage.md').length)
      assert.ok(read(base + '/usage.md').includes('guide pattern-' + item.name))
      assert.ok(read('.spark-ui/guides/pattern-' + item.name + '.md').includes('**Verification**'))
      assert.ok(read(base + '/props.md').includes('Props'))
      if (fs.existsSync(file(base + '/examples/parts.md'))) {
        assert.ok(read(base + '/parts.md').includes('parts.'))
        assert.ok(read(base + '/css.md').includes(framework === 'react' ? 'className:' : 'class:'))
      }
      const samples = fs.readdirSync(file(base + '/examples'))
      assert.ok(samples.length)
      for (const sample of samples) {
        const body = read(base + '/examples/' + sample)
        assert.ok(body.includes(framework === 'react' ? '```tsx' : '```svelte'))
        assert.doesNotMatch(body, /@spark\/|@\/components\/ui|\{\{ui\}\}/)
        assert.doesNotMatch(body, /https?:\/\/[\w.-]+\.(?:intranet|internal|corp)\b/)
      }
    }
    const before = fs.statSync(file('.spark-ui/manifest.json')).mtimeMs
    assert.equal(query('init'), run('init'))
    assert.match(query('example', 'dialog', 'object'), /\$lib\/ui\/dialog/)
    assert.match(query('props', 'dialog'), framework === 'react' ? /ReactNode/ : /Snippet/)
    assert.match(query('props', 'button'), /outline/)
    assert.match(query('props', 'input'), /startIcon/)
    assert.match(query('examples', 'dialog'), /parts/)
    const basic = JSON.parse(query('component', 'dialog', '--json'))
    assert.match(basic.content, framework === 'react' ? /<Dialog title=/ : /#snippet title\(\)/)
    assert.doesNotMatch(basic.content, /Dialog\.Root|parts\.content/)
    assert.deepEqual(basic.sources, ['.spark-ui/components/dialog/README.md'])
    for (const action of ['usage', 'parts', 'css', 'props', 'examples'])
      assert.ok(basic.next.includes(`node .spark-ui/cli.mjs ${action} dialog`))
    assert.ok(basic.next.includes('node .spark-ui/cli.mjs guide pattern-dialog'))
    const usage = JSON.parse(query('usage', 'dialog', '--json'))
    assert.ok(usage.next.includes('node .spark-ui/cli.mjs guide pattern-dialog'))
    assert.match(query('guide', 'pattern-dialog'), /\*\*Components\*\*.*`dialog`/)
    assert.match(query('search', 'Resolve a decision'), /guide pattern-dialog/)
    assert.match(query('usage', 'dialog'), /onOpenChange/)
    assert.match(query('parts', 'dialog'), /Dialog\.Positioner.*Content/)
    assert.match(query('parts', 'button'), /parts\.button.*Button\.Root/)
    assert.match(query('parts', 'input'), /Textarea/)
    assert.match(query('parts', 'select'), /Select\.HiddenSelect/)
    assert.match(query('parts', 'toast'), /Toaster/)
    assert.match(query('parts', 'format'), /RelativeTime/)
    assert.doesNotMatch(query('component', 'portal'), /parts portal|css portal/)
    assert.match(execute(bin, ['parts', 'portal'], 1), /missing/)
    assert.match(query('css', 'dialog'), /\.spark-dialog-content/)
    assert.match(query('guide', 'design'), /Fieldset/)
    assert.match(query('search', 'spark-dialog-content'), /css dialog/)
    write('.spark-ui/guides/pattern-order-form.md', '# Order form\n\nValidate the quantity.')
    assert.match(query('search', 'order form'), /guide pattern-order-form/)
    assert.match(query('guide', 'pattern-order-form'), /quantity/)
    assert.match(query('guides'), /styling/)
    assert.match(query('guide', 'installation'), new RegExp('dialog-' + framework))
    assert.match(query('info'), new RegExp(framework))
    assert.equal(
      JSON.parse(query('search', 'dialog', '--json')).items[0].file,
      'components/dialog/README.md',
    )
    assert.match(query('search', 'date range'), /DatePicker/)
    write('.spark-ui/project.md', 'Use project tokens.')
    write('.spark-ui/components/chip/README.md', '# Chip\n\nLocal chip')
    write('.spark-ui/components/dialog/README.md', '# Dialog\n\nLocal modal')
    assert.match(query('init'), /Use project tokens/)
    assert.match(query('component', 'dialog'), /Local modal/)
    assert.match(query('list'), /Local chip/)
    assert.deepEqual(JSON.parse(query('component', 'chip', '--json')).next, [])
    write('.spark-ui/components/chip/usage.md', '# Chip usage\n\nLocal chip actions')
    assert.match(query('component', 'chip'), /usage chip/)
    assert.match(query('usage', 'chip'), /Local chip actions/)
    assert.match(query('search', 'local chip'), /Chip/)
    write('nested/app/file', '')
    assert.equal(execute(bin, ['init'], 0, file('nested/app')), query('init'))
    run(
      'setup',
      '--cwd',
      file('nested'),
      '--framework',
      framework === 'svelte' ? 'react' : 'svelte',
    )
    assert.doesNotMatch(execute(bin, ['init'], 0, file('nested/app')), /Use project tokens/)
    assert.equal(fs.statSync(file('.spark-ui/manifest.json')).mtimeMs, before)
    assert.match(query('doctor'), /CLI /)
  })
}

test('updates preserve customizations, conflicts and deletions', (t) => {
  const { execute, write, read, file, run, query } = fixture(t)
  run('setup', '--framework', 'react', '--dry-run')
  assert.ok(!fs.existsSync(file('.spark-ui')))
  run('setup', '--framework', 'react')
  assert.match(execute(bin, ['setup', '--framework', 'svelte'], 1), /Existing/)
  write('.spark-ui/project.md', 'Project conventions')
  write('.spark-ui/spark.json', JSON.stringify({ framework: 'react', ui: '@workspace/design' }))
  const dialog = '.spark-ui/components/dialog/README.md'
  write(dialog, 'Local content')
  const gone = '.spark-ui/components/button/README.md'
  fs.unlinkSync(file(gone))
  write('.spark-ui/components/custom/README.md', 'Custom controls')
  const manifest = read('.spark-ui/manifest.json')
  assert.match(run('update', '--dry-run'), /Conflict/)
  assert.equal(read('.spark-ui/manifest.json'), manifest)
  assert.ok(!fs.existsSync(file('.spark-ui/incoming')))
  const report = run('update')
  const incoming = report.match(/Merge (\.spark-ui\/incoming\/[^ ]+) manually/)
  assert.ok(incoming)
  assert.match(read(incoming[1]), /@workspace\/design\/dialog/)
  assert.match(query('component', 'input'), /@workspace\/design\/input/)
  assert.equal(read(dialog), 'Local content')
  assert.equal(read('.spark-ui/project.md'), 'Project conventions')
  assert.ok(!fs.existsSync(file(gone)))
  assert.doesNotMatch(query('search', 'dialog', '--full'), /incoming\//)
  assert.match(query('list'), /Custom controls/)
  assert.match(execute(bin, ['doctor'], 1), /Missing or deleted/)
  assert.match(run('update'), /Up to date/)
})

test('managed instructions are reversible and preserve existing skills and Claude imports', (t) => {
  const { run, read, write, file } = fixture(t)
  const existing = '<!-- BEGIN:storybook-skills -->\nOriginal instructions'
  write('AGENTS.md', existing)
  write('CLAUDE.md', '@AGENTS.md\n')
  write('.claude/skills/spark-ui/SKILL.md', 'Original skill')
  run('setup', '--framework', 'react', '--agents')
  run('agents', 'install')
  assert.equal(read('AGENTS.md').split('BEGIN:spark-ui').length, 2)
  assert.equal(read('CLAUDE.md'), '@AGENTS.md\n')
  assert.equal(read('.claude/skills/spark-ui/SKILL.md'), 'Original skill')
  assert.match(read('.agents/skills/spark-ui/SKILL.md'), /node \.spark-ui\/cli.mjs init/)
  run('agents', 'remove')
  assert.equal(read('AGENTS.md'), existing)
  assert.ok(!fs.existsSync(file('.agents/skills/spark-ui/SKILL.md')))
  run('agents', 'install')
  write('AGENTS.md', read('AGENTS.md').replace('Before creating', 'Before editing'))
  run('agents', 'remove')
  assert.match(read('AGENTS.md'), /Before editing/)
})

test('reject invalid inputs, path traversal and linked documentation', (t) => {
  const { run, file, write, execute } = fixture(t)
  assert.match(execute(bin, ['init'], 1), /setup/)
  assert.match(execute(bin, ['setup', '--framework', 'vue'], 1), /framework/)
  run('setup', '--framework', 'svelte')
  assert.match(execute(bin, ['component', '../project'], 1), /component/)
  assert.match(execute(bin, ['guide', 'absent'], 1), /missing/)
  write('outside.md', 'Outside')
  fs.symlinkSync(file('outside.md'), file('.spark-ui/guides/external.md'))
  assert.match(execute(bin, ['guide', 'external'], 1), /symbolic link/)
  fs.symlinkSync(file('outside.md'), file('AGENTS.md'))
  assert.match(execute(bin, ['agents', 'install'], 1), /symbolic link/)
  assert.equal(fs.readFileSync(file('outside.md'), 'utf8'), 'Outside')
})

test('authoring skills ship intact, install independently and preserve user changes', (t) => {
  const { run, read, file, write } = fixture(t)
  const skills = ['spark-ui-documentation', 'spark-ui-component-parts', 'spark-ui-patterns']
  const paths = ['.agents', '.claude'].flatMap((dir) =>
    skills.map((name) => dir + '/skills/' + name + '/SKILL.md'),
  )
  run('setup', '--framework', 'svelte')
  run('agents', 'install', '--dry-run')
  for (const target of paths) assert.ok(!fs.existsSync(file(target)))
  run('agents', 'install')
  const manifest = read('.spark-ui/manifest.json')
  run('agents', 'install')
  assert.equal(read('.spark-ui/manifest.json'), manifest)
  for (const target of paths) {
    const source = fs.readFileSync(
      path.join(import.meta.dirname, target.slice(target.indexOf('skills/'))),
      'utf8',
    )
    assert.equal(read(target), source)
    assert.equal(
      fs.readFileSync(path.resolve(import.meta.dirname, '../..', target), 'utf8'),
      source,
      'Run pnpm --filter @spark-ui/llm skills:sync',
    )
  }
  write(paths[0], 'My local documentation skill')
  run('agents', 'install')
  run('agents', 'remove')
  assert.equal(read(paths[0]), 'My local documentation skill')
  for (const target of paths.slice(1)) assert.ok(!fs.existsSync(file(target)))
  write(paths[2], 'Preexisting pattern skill')
  run('agents', 'install')
  assert.equal(read(paths[2]), 'Preexisting pattern skill')
})
