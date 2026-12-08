'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Avatar as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Avatar. Subcomponents remain available as Avatar.Root, etc. */
export interface AvatarProps {
  /** Person or entity name; the image alt text and the source of the default initials. */
  name: string
  /** Image URL. The fallback shows while it loads and when it fails. */
  src?: string
  /** Fallback content. Defaults to up to two initials taken from name. */
  fallback?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/avatar
 * @example
 * <Avatar name="Ada Lovelace" src="/ada.png" />
 */
export const Avatar = Object.assign(function Avatar({
  name,
  src,
  fallback,
  parts = {},
}: AvatarProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Fallback {...parts.fallback}>{fallback ?? initials}</ComponentParts.Fallback>
      {src != null && <ComponentParts.Image {...parts.image} src={src} alt={name} />}
    </ComponentParts.Root>
  )
}, ComponentParts)
