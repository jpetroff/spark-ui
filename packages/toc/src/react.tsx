'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useRef } from 'react'
import { Toc as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Toc. Subcomponents remain available as Toc.Root, etc. */
export interface TocProps {
  /**
   * Headings to track, in document order. `value` is the heading element id; `depth` is its level
   * (2 for h2) and indents nested entries.
   */
  items: { value: string; label: string; depth: number }[]
  /** Navigation heading. */
  title?: ReactNode
  /**
   * The document whose headings are tracked. When given, it renders in Toc.Content, which scrolls;
   * leave it out to track headings elsewhere on the page.
   */
  children?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onValueChange, rootMargin, threshold and scrollEl. Items come from items. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'items'>
    /** Scrolling document props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Navigation landmark props. */
    nav?: Omit<ComponentProps<typeof ComponentParts.Nav>, 'children'>
    /** Heading props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Link list props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children'>
    /** Props shared by entries. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'item'>
    /** Props shared by links. */
    link?: Omit<ComponentProps<typeof ComponentParts.Link>, 'children' | 'href'>
    /** Active-entry marker props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/toc
 * @example
 * <Toc items={[{ value: "install", label: "Install", depth: 2 }]}><h2 id="install">Install</h2>…</Toc>
 */
export const Toc = Object.assign(function Toc({
  items,
  title = 'On this page',
  children,
  parts = {},
}: TocProps) {
  const contentRef = useRef<HTMLDivElement | null>(null)
  return (
    <ComponentParts.Root
      scrollEl={children != null ? () => contentRef.current : undefined}
      {...parts.root}
      items={items}
    >
      {children != null && (
        <ComponentParts.Content {...parts.content} ref={contentRef}>
          {children}
        </ComponentParts.Content>
      )}
      <ComponentParts.Nav {...parts.nav}>
        <ComponentParts.Title {...parts.title}>{title}</ComponentParts.Title>
        <ComponentParts.List {...parts.list}>
          <ComponentParts.Indicator {...parts.indicator} />
          {items.map((item) => (
            <ComponentParts.Item {...parts.item} key={item.value} item={item}>
              <ComponentParts.Link data-combo="block" {...parts.link} href={`#${item.value}`}>
                <span data-combo="mid">
                  <span>{item.label}</span>
                </span>
              </ComponentParts.Link>
            </ComponentParts.Item>
          ))}
        </ComponentParts.List>
      </ComponentParts.Nav>
    </ComponentParts.Root>
  )
}, ComponentParts)
