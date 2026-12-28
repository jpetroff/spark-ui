export interface Fence {
  lang: string
  title: string
  /** Highlighted line numbers, counted from 1. */
  lines: Set<number>
}

/** Reads a fence info string: ```tsx title="app.tsx" {2,4-6} */
export function parseFence(info = ''): Fence {
  const lang = info.match(/^[\w-]+/)?.[0] ?? ''
  const title = info.match(/title="([^"]*)"/)?.[1] ?? ''
  const lines = new Set<number>()
  for (const range of info.match(/\{([\d,\s-]+)\}/)?.[1]?.split(',') ?? []) {
    const [from, to = from] = range.split('-').map(Number)
    for (let line = from!; line <= to!; line++) lines.add(line)
  }
  return { lang, title, lines }
}
