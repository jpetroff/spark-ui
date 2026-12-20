import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

for (const framework of ['react', 'svelte']) {
  test(framework + ' snapshot contains only maintained Markdown, with no missing pages', () => {
    const docs: Record<string, string> = JSON.parse(
      fs.readFileSync(path.join(import.meta.dirname, 'dist', framework + '.json'), 'utf8'),
    )
    const sources: Record<string, string> = {}
    for (const source of ['shared', framework]) {
      const root = path.join(import.meta.dirname, 'docs', source)
      for (const file of fs.readdirSync(root, { recursive: true, encoding: 'utf8' })) {
        if (!file.endsWith('.md')) continue
        assert.ok(!(file in sources), 'Duplicate Markdown path: ' + file)
        sources[file] = fs
          .readFileSync(path.join(root, file), 'utf8')
          .replaceAll('{{framework}}', framework)
      }
    }
    assert.deepEqual(docs, sources)
  })

  test(framework + ' patterns cover the catalog and reference published neighbors', () => {
    const docs: Record<string, string> = JSON.parse(
      fs.readFileSync(path.join(import.meta.dirname, 'dist', framework + '.json'), 'utf8'),
    )
    const slugs = Object.keys(docs)
      .filter((file) => /^components\/[^/]+\/README\.md$/.test(file))
      .map((file) => file.split('/')[1])
      .sort()
    const patterns = Object.keys(docs)
      .filter((file) => /^guides\/pattern-[^/]+\.md$/.test(file))
      .sort()
    assert.deepEqual(patterns, slugs.map((slug) => `guides/pattern-${slug}.md`).sort())
    for (const slug of slugs) {
      const file = `guides/pattern-${slug}.md`
      const body = docs[file]
      assert.match(body, /^# .+\n\n[^#\n].+\n\n/, file)
      assert.ok(body.includes(`- **ID** ${slug}\n`), file)
      for (const label of [
        'Context',
        'Problem',
        'Forces',
        'Solution',
        'Components',
        'Rules',
        'Variations',
        'Relationships',
        'Verification',
      ])
        assert.match(body, new RegExp(`^- \\*\\*${label}\\*\\* .+`, 'm'), file)
      const responsibilities = body.split('- **Components** ')[1].split('\n')[0]
      assert.ok(responsibilities.includes('`' + slug + '`'), file)
      assert.match(body, /\*\*Rules\*\*.*\bMust\b/, file)
      assert.ok(docs[`components/${slug}/usage.md`].includes('guide pattern-' + slug), slug)
      for (const [, guide] of body.matchAll(/`guide ([\w-]+)`/g))
        assert.ok(docs[`guides/${guide}.md`], `${file}: missing guide ${guide}`)
    }
  })
}
