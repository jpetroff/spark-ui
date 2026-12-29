/*
 * Updates src/docs/content/index.json, which sets the order and labels of the docs pages, to match
 * the Markdown files next to it. Files and folders already in the index keep their place and label.
 * New ones go to the end with a label made from the filename, and deleted ones are dropped.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

type Labels = Record<string, string>

interface Index {
  /** Labels of the pages directly in content/, by filename. */
  pages: Labels
  /** Sidebar sections, by folder. */
  sections: Record<string, { label: string; pages: Labels }>
}

const content = fileURLToPath(new URL('../src/docs/content', import.meta.url))
const indexFile = join(content, 'index.json')

/** `01 getting-started` becomes `Getting started`; components go by their export name. */
function sampleLabel(name: string, folder = '') {
  // Numbers that only sort the files: "01 colors", "2-themes", "04patterns", but not "3d".
  const slug = name.replace(/^(\d+[\s._-]+(?=[^\s._-])|\d{2,}(?=[^\d\s._-]))/, '')
  const words = slug.split(/[\s_-]+/).filter(Boolean)
  const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
  return folder === 'components' ? words.map(capitalize).join('') : capitalize(words.join(' '))
}

/** Existing keys in their order, then the new ones. Keys that aren't in `found` are dropped. */
const mergeKeys = (existing: object, found: string[]) => [
  ...Object.keys(existing).filter((key) => found.includes(key)),
  ...found.filter((key) => !Object.hasOwn(existing, key)),
]

const mergePages = (existing: Labels, files: string[], folder?: string): Labels =>
  Object.fromEntries(
    mergeKeys(existing, files).map((file) => [
      file,
      existing[file] ?? sampleLabel(basename(file, '.md'), folder),
    ]),
  )

const folders: Record<string, string[]> = {}
const files = readdirSync(content, { recursive: true, encoding: 'utf8' })
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => file.endsWith('.md'))
  .sort()
for (const file of files) (folders[dirname(file)] ??= []).push(basename(file))
const { '.': rootFiles = [], ...sectionFiles } = folders

const before = existsSync(indexFile) ? readFileSync(indexFile, 'utf8') : ''
const index: Index = before ? JSON.parse(before) : { pages: {}, sections: {} }

const next: Index = {
  pages: mergePages(index.pages, rootFiles),
  sections: Object.fromEntries(
    mergeKeys(index.sections, Object.keys(sectionFiles)).map((folder) => {
      const section = index.sections[folder]
      return [
        folder,
        {
          label: section?.label ?? sampleLabel(basename(folder)),
          pages: mergePages(section?.pages ?? {}, sectionFiles[folder]!, folder),
        },
      ]
    }),
  ),
}

const paths = ({ pages, sections }: Index) => [
  ...Object.keys(pages),
  ...Object.entries(sections).flatMap(([folder, section]) =>
    Object.keys(section.pages).map((file) => `${folder}/${file}`),
  ),
]
const [oldPaths, newPaths] = [paths(index), paths(next)]
for (const path of newPaths) if (!oldPaths.includes(path)) console.log(`Added ${path}`)
for (const path of oldPaths) if (!newPaths.includes(path)) console.log(`Removed ${path}`)

const after = `${JSON.stringify(next, null, 2)}\n`
if (after === before) console.log('The docs index is up to date.')
else writeFileSync(indexFile, after)
