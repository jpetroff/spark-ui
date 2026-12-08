import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Avatar as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/avatar-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Avatar. Subcomponents remain available as Avatar.Root, etc. */
export interface AvatarProps {
  /** Person or entity name; the image alt text and the source of the default initials. */
  name: string
  /** Image URL. The fallback shows while it loads and when it fails. */
  src?: string
  /** Fallback content. Defaults to up to two initials taken from name. */
  fallback?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** onStatusChange and root DOM props. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Image props; src and alt come from the wrapper. */
    image?: Omit<ComponentProps<typeof ComponentParts.Image>, 'children' | 'src' | 'alt'>
    /** Fallback props. */
    fallback?: Omit<ComponentProps<typeof ComponentParts.Fallback>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/avatar-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/avatar
 * @example
 * <Avatar name="Ada Lovelace" src="/ada.png" />
 */
export const Avatar = Object.assign(AssembledComponent, ComponentParts)
