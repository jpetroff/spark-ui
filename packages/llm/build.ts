import fs from 'node:fs'
import { readDocumentation } from './content.ts'

const read = (file: string) => fs.readFileSync(file, 'utf8')
const write = (file: string, body: string) => fs.writeFileSync('dist/' + file, body)
const registry: { items: { name: string }[] } = JSON.parse(read('../../registry.json'))
const { version } = JSON.parse(read('package.json'))

for (const framework of ['react', 'svelte'] as const) {
  const items = registry.items
    .map((item) => item.name)
    .filter((name) => name.endsWith('-' + framework))
    .map((name) => name.slice(0, -framework.length - 1))
  if (!items.length) throw Error('No registry entries: ' + framework)
  const docs = readDocumentation('docs', framework, items)
  write(framework + '.json', JSON.stringify(docs))
  console.log(`${framework}: ${items.length} components, ${Object.keys(docs).length} documents`)
}
for (const file of ['agent.md', 'skill.md', 'project.md']) write(file, read('templates/' + file))
write('cli.mjs', read('dist/cli.mjs').replace('__SPARK_VERSION__', version))
fs.chmodSync('dist/bin.mjs', 0o755)
