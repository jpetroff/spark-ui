import type { Component } from 'svelte'

const modules = import.meta.glob<Record<string, Component<any>>>(
  '../../../packages/*/src/svelte.ts',
)

const words = (slug: string) =>
  slug.split('-').map((word) => word[0]!.toUpperCase() + word.slice(1))

/** Loads an assembled component by package name: date-picker is DatePicker. */
export async function loadComponent(name: string, exported = words(name).join('')) {
  const load = modules[`../../../packages/${name}/src/svelte.ts`]
  const component = (await load?.())?.[exported]
  if (!component) throw new Error(`There is no component “${name}” with the export “${exported}”.`)
  return component
}

/** Attribute names arrive in lower case, so the common camelCase props are listed here. */
const camelCase = Object.fromEntries(
  ['defaultChecked', 'defaultOpen', 'defaultPressed', 'defaultValue', 'readOnly', 'showArrow'].map(
    (name) => [name.toLowerCase(), name],
  ),
)

export type Attributes = Record<string, string>

function parseJson(source: string) {
  try {
    return JSON.parse(source) as Record<string, unknown>
  } catch {
    throw new Error(`props is not valid JSON: ${source}`)
  }
}

/**
 * Turns the attributes of a tag into component props. Each one goes to the component itself and
 * to parts.root, because some components take state on the root part and ignore unknown props.
 */
export function componentProps({ props: json, ...attributes }: Attributes) {
  const values: Record<string, unknown> = {}
  for (const [name, value] of Object.entries(attributes)) {
    values[camelCase[name] ?? name] =
      value === '' || value === 'true' ? true : value === 'false' ? false : value
  }
  const extra = json ? parseJson(json) : {}
  const parts = (extra.parts ?? {}) as Record<string, object>
  return { ...values, ...extra, parts: { ...parts, root: { ...values, ...parts.root } } }
}
