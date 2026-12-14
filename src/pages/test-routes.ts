import type { ComponentType } from 'react'

/**
 * Every file in ./test is one component's test page, served at /test/{file name}. The file
 * name is the package folder name, so adding `test/date-picker.tsx` adds /test/date-picker.
 */
const pages = import.meta.glob<ComponentType>('./test/*.tsx', { eager: true, import: 'default' })

export const testPages = new Map(
  Object.entries(pages).map(([path, Page]) => [path.slice('./test/'.length, -'.tsx'.length), Page]),
)

/** The page for `/test/{id}`, or undefined for any other path. */
export function testPageFor(path: string) {
  const match = /^\/test\/([^/]+)$/.exec(path)
  return match ? testPages.get(match[1]!) : undefined
}
