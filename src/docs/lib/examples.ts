import type { Component } from 'svelte'

type Loaders<T> = Record<string, () => Promise<T>>

// Pages can bring their own examples; the packages' examples ship to consumers and stay as is.
const own = import.meta.glob<{ default: Component }>('../examples/*/*.svelte')
const packaged = import.meta.glob<{ default: Component }>(
  '../../../packages/*/src/examples/*.svelte',
)
const ownSource = import.meta.glob<string>('../examples/*/*.{svelte,tsx}', {
  query: '?raw',
  import: 'default',
})
const packagedSource = import.meta.glob<string>('../../../packages/*/src/examples/*.{svelte,tsx}', {
  query: '?raw',
  import: 'default',
})

function find<T>(name: string, extension: string, local: Loaders<T>, shared: Loaders<T>) {
  const [component, example] = name.split('/')
  return (
    local[`../examples/${component}/${example}.${extension}`] ??
    shared[`../../../packages/${component}/src/examples/${example}.${extension}`]
  )
}

/** Loads "button/slots" from src/docs/examples/, then from packages/button/src/examples/. */
export async function loadExample(name: string) {
  const load = find(name, 'svelte', own, packaged)
  if (!load) throw new Error(`There is no example “${name}”.`)
  return (await load()).default
}

/** Example source with the import paths a consumer has after installing the component. */
export async function loadSource(name: string, extension: 'svelte' | 'tsx') {
  const source = await find(name, extension, ownSource, packagedSource)?.()
  return source
    ?.trim()
    .replace(/@spark\/([\w-]+)\/(?:react\.tsx|svelte\.ts)/g, '@/components/ui/$1')
}
