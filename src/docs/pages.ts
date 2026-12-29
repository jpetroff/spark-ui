import index from './content/index.json'

const files = import.meta.glob<string>('./content/**/*.md', { query: '?raw', import: 'default' })

export interface Page {
  href: string
  title: string
  load: () => Promise<string>
}

/** Pages in index order. A file deleted since the last `pnpm docs:index` is left out. */
const toPages = (folder: string, labels: Record<string, string>): Page[] =>
  Object.entries(labels).flatMap(([name, title]) => {
    const path = `./content/${folder}${name}`
    if (!(path in files)) return []
    const slug = (folder + name).slice(0, -'.md'.length)
    return [{ href: slug === 'index' ? '/docs' : `/docs/${slug}`, title, load: files[path]! }]
  })

export const sections = Object.entries(index.sections).map(([folder, { label, pages }]) => ({
  title: label,
  pages: toPages(`${folder}/`, pages),
}))

/** Every page in content/index.json: content/guides/themes.md is /docs/guides/themes. */
const pages = [...toPages('', index.pages), ...sections.flatMap((section) => section.pages)]

export function findPage(pathname: string) {
  const href = pathname.replace(/\/+$/, '')
  return pages.find((page) => page.href === href)
}

export const home = findPage('/docs')
