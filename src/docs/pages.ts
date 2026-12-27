const files = import.meta.glob<string>('./content/**/*.md', { query: '?raw', import: 'default' })

export interface Page {
  href: string
  title: string
  /** Folder under content/, empty for the documentation home. */
  section: string
  load: () => Promise<string>
}

const words = (slug: string) =>
  slug.split('-').map((word) => word[0]!.toUpperCase() + word.slice(1))

function toPage([file, load]: [string, () => Promise<string>]): Page {
  const path = file.slice('./content/'.length, -'.md'.length)
  if (path === 'index') return { href: '/docs', title: 'Documentation', section: '', load }

  const slash = path.lastIndexOf('/')
  const section = path.slice(0, Math.max(slash, 0))
  const name = path.slice(slash + 1)
  // Components go by their export name (DatePicker), other pages by a sentence-case title.
  const title =
    section === 'components'
      ? words(name).join('')
      : name[0]!.toUpperCase() + name.slice(1).replaceAll('-', ' ')
  return { href: `/docs/${path}`, title, section, load }
}

/** Every Markdown file in content/ is a page: content/guides/themes.md is /docs/guides/themes. */
const pages = Object.entries(files).map(toPage)

export const sections = [
  { title: 'Guides', pages: pages.filter((page) => page.section === 'guides') },
  { title: 'Components', pages: pages.filter((page) => page.section === 'components') },
]

export function findPage(pathname: string) {
  const href = pathname.replace(/\/+$/, '')
  return pages.find((page) => page.href === href)
}
