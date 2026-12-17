'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { NavigationMenu as ComponentParts } from './react/ark/index.ts'
import { IconChevronDown } from '@tabler/icons-react'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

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
      icon?: ReactNode
      current?: boolean
    }[]
  }[]
  /**
   * Open/closed marker in the end icon of each panel trigger's Button. Defaults to the Tabler
   * `chevron-down` icon.
   */
  indicator?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/navigation-menu
 * @example
 * <NavigationMenu label="Main" items={[{ value: "docs", label: "Docs", links: [{ href: "/start", label: "Get started" }] }, { value: "blog", label: "Blog", href: "/blog" }]} />
 */
export const NavigationMenu = Object.assign(function NavigationMenu({
  label,
  items,
  indicator = <IconChevronDown />,
  parts = {},
}: NavigationMenuProps) {
  return (
    <ComponentParts.Root aria-label={label} {...parts.root}>
      <ComponentParts.List {...parts.list}>
        {items.map((item) => (
          <ComponentParts.Item
            {...parts.item}
            key={item.value}
            value={item.value}
            disabled={item.disabled}
          >
            {item.links != null ? (
              <>
                <ComponentParts.Trigger {...parts.trigger} asChild>
                  <Button variant="ghost" endIcon={indicator}>
                    {item.label}
                  </Button>
                </ComponentParts.Trigger>
                <ComponentParts.Content {...parts.content}>
                  {item.links.map((link) => (
                    <ComponentParts.Link
                      data-combo="block"
                      {...parts.link}
                      key={link.href}
                      href={link.href}
                      current={link.current}
                    >
                      {link.icon != null && (
                        <span data-combo="leading">
                          <span data-slot="icon" aria-hidden="true">
                            {link.icon}
                          </span>
                        </span>
                      )}
                      <span data-combo={link.description != null ? 'mid multiline' : 'mid'}>
                        <span>{link.label}</span>
                        {link.description != null && <span>{link.description}</span>}
                      </span>
                    </ComponentParts.Link>
                  ))}
                </ComponentParts.Content>
              </>
            ) : (
              <ComponentParts.Link data-combo="block" {...parts.link} href={item.href}>
                <span data-combo="mid">
                  <span>{item.label}</span>
                </span>
              </ComponentParts.Link>
            )}
          </ComponentParts.Item>
        ))}
      </ComponentParts.List>
    </ComponentParts.Root>
  )
}, ComponentParts)
