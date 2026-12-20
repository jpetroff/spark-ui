import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

// Resolve the distributed alias back to the source entry for each framework.
// Compile the maintained Markdown quick starts and CSS overrides against the public entries.
for (const framework of ['react', 'svelte']) {
  test(framework + ' quick starts type-check against the public entries', (t) => {
    const cwd = path.resolve(import.meta.dirname, '../..')
    const dir = fs.mkdtempSync(path.join(import.meta.dirname, 'fixture-'))
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
    const docs: Record<string, string> = JSON.parse(
      fs.readFileSync(path.join(import.meta.dirname, 'dist', framework + '.json'), 'utf8'),
    )
    const react = framework === 'react'
    const ext = react ? 'tsx' : 'svelte'
    let count = 0
    for (const [file, body] of Object.entries(docs)) {
      if (!file.endsWith('/README.md')) continue
      const [, slug] = file.split('/')
      const source = body.split('```' + ext + '\n')[1]?.split('\n```')[0]
      assert.ok(source?.includes('{{ui}}/' + slug), file)
      const css = docs['components/' + slug + '/css.md']?.match(/`(parts=\{\{[^`]+\}\})`/)?.[1]
      const name = body.split('\n')[0].slice(2)
      const example = source.replace(
        /\{\{ui\}\}\/([\w-]+)/g,
        react ? '@/components/ui/$1' : '@spark/$1/svelte.ts',
      )
      fs.writeFileSync(path.join(dir, slug + '.' + ext), example)
      if (css) {
        const alias = react ? '@/components/ui/' + slug : '@spark/' + slug + '/svelte.ts'
        const assignment = `import type { ${name}Props } from '${alias}'\nconst parts: ${name}Props['parts'] = ${css.slice(7, -1)}\nvoid parts`
        fs.writeFileSync(
          path.join(dir, slug + '-style.' + ext),
          react ? assignment : `<script lang="ts">\n${assignment}\n</script>`,
        )
      }
      count++
    }
    assert.ok(count > 0)
    const config = path.join(dir, 'tsconfig.json')
    fs.writeFileSync(
      config,
      JSON.stringify({
        extends: `../../../tsconfig.vendor-${framework}.json`,
        include: ['*.' + ext],
      }),
    )
    const command = react
      ? ['node_modules/typescript/bin/tsc', '-p', config]
      : [
          'packages/vendor-tools/node_modules/svelte-check/bin/svelte-check',
          '--tsconfig',
          config,
          '--threshold',
          'error',
        ]
    const result = spawnSync(process.execPath, command, { cwd, encoding: 'utf8' })
    assert.equal(result.status, 0, result.stderr + result.stdout)
  })
}
