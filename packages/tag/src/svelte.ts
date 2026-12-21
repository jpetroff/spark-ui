import './styles.css'
import type { ComponentProps, Snippet } from 'svelte'
import Root from './svelte/tag-root.svelte'
import Text from './svelte/tag-text.svelte'
import Composition from './svelte/tag-composition.svelte'

export type TagProps = ComponentProps<typeof Root> & {
  action?: Snippet
  parts?: {
    root?: Omit<ComponentProps<typeof Root>, 'children'>
    text?: Omit<ComponentProps<typeof Text>, 'children'>
  }
}

export const Tag = Object.assign(Composition, { Root, Text })
