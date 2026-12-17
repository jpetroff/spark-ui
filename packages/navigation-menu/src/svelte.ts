import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { NavigationMenu as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/navigation-menu-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled NavigationMenu. Subcomponents remain available as NavigationMenu.Root, etc. */
export interface NavigationMenuProps {
  /** Accessible name of the navigation landmark. */
  label: string
  /**
   * Top-level entries. An entry with `href` is a plain link; an entry with `links` opens a panel of
   * links, each with an optional description and icon.
   */
  items: {
    value: string
    label: string
    href?: string
    disabled?: boolean
    links?: {
      href: string
      label: string
      description?: string
      icon?: Snippet
      current?: boolean
    }[]
  }[]
  /**
   * Open/closed marker in the end icon of each panel trigger's Button. Defaults to the Tabler
   * `chevron-down` icon.
   */
  indicator?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onValueChange, orientation, openDelay and closeDelay. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Top-level list props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children'>
    /** Props shared by top-level entries. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'value' | 'disabled'>
    /** Props shared by panel triggers, merged into their Buttons (variant="ghost"). */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
    /** Props shared by panels. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Props shared by links, both top-level and in panels. */
    link?: Omit<ComponentProps<typeof ComponentParts.Link>, 'children' | 'href' | 'current'>
  }
}

/**
 * Editable markup lives in ./svelte/navigation-menu-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/navigation-menu
 * @example
 * <NavigationMenu label="Main" items={[{ value: "blog", label: "Blog", href: "/blog" }]} />
 */
export const NavigationMenu = Object.assign(AssembledComponent, ComponentParts)
