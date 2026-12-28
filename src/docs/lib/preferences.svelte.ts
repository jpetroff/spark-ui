import type { ColorFormat } from './color'

const key = 'spark-docs-framework'

function savedFramework() {
  try {
    return localStorage.getItem(key) === 'svelte' ? 'svelte' : 'react'
  } catch {
    return 'react'
  }
}

let framework = $state(savedFramework())
let colorFormat = $state<ColorFormat>('HEX')

/** Choices shared by every element on the page. The framework is kept for the next visit. */
export const preferences = {
  get framework() {
    return framework
  },
  set framework(value: string) {
    framework = value === 'svelte' ? 'svelte' : 'react'
    try {
      localStorage.setItem(key, framework)
    } catch {
      // Private windows can block storage; the choice then lasts for this page.
    }
  },
  get colorFormat() {
    return colorFormat
  },
  set colorFormat(value: ColorFormat) {
    colorFormat = value
  },
}
