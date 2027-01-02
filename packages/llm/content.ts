import fs from 'node:fs'
import path from 'node:path'

// Paths below shared/ and <framework>/ match the installed .spark-ui/ snapshot.
function markdown(root: string, sub = ''): Record<string, string> {
  const docs: Record<string, string> = {}
  for (const entry of fs
    .readdirSync(path.join(root, sub), { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))) {
    const file = sub ? sub + '/' + entry.name : entry.name
    if (entry.isDirectory()) Object.assign(docs, markdown(root, file))
    else if (entry.isFile() && entry.name.endsWith('.md'))
      docs[file] = fs.readFileSync(path.join(root, file), 'utf8')
  }
  return docs
}

export function readDocumentation(
  root: string,
  framework: 'react' | 'svelte',
  components: string[],
) {
  const docs = markdown(path.join(root, 'shared'))
  for (const [file, body] of Object.entries(markdown(path.join(root, framework)))) {
    if (file in docs)
      throw Error(`Duplicate documentation: shared/${file} and ${framework}/${file}`)
    docs[file] = body
  }
  const known = new Set(components)
  for (const [file, body] of Object.entries(docs)) {
    if (file.startsWith('components/')) {
      const slug = file.split('/')[1]
      if (!known.has(slug)) throw Error(`Unknown ${framework} component documentation: ${slug}`)
    }
    if (!/^# .+\n\n/.test(body)) throw Error(`Missing document heading: ${framework}/${file}`)
    if (/@spark\/|@\/components\/ui|https?:\/\/[\w.-]+\.(?:intranet|internal|corp)\b/.test(body))
      throw Error(`Workspace references in ${framework}/${file}`)
    for (const [, dependency] of body.matchAll(/\{\{ui\}\}\/([\w-]+)/g))
      if (!known.has(dependency)) throw Error(`Unknown component import in ${file}: ${dependency}`)
    docs[file] = body.replaceAll('{{framework}}', framework)
  }
  for (const slug of components) {
    for (const file of [
      `components/${slug}/README.md`,
      `components/${slug}/usage.md`,
      `components/${slug}/props.md`,
      `guides/pattern-${slug}.md`,
    ])
      if (!docs[file]) throw Error(`Missing documentation: ${framework}/${file}`)
    if (!Object.keys(docs).some((file) => file.startsWith(`components/${slug}/examples/`)))
      throw Error(`Missing examples: ${framework}/${slug}`)
  }
  return docs
}
