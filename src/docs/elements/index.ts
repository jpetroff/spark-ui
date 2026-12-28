import type { Component } from 'svelte'
import { FootnoteRef, FootnoteSection } from '@humanspeak/svelte-markdown/extensions/footnote'
import Badge from './Badge.svelte'
import Callout from './Callout.svelte'
import Card from './Card.svelte'
import Cards from './Cards.svelte'
import Checkbox from './Checkbox.svelte'
import CodeBlock from './CodeBlock.svelte'
import Column from './Column.svelte'
import Columns from './Columns.svelte'
import Contrast from './Contrast.svelte'
import Div from './Div.svelte'
import Do from './Do.svelte'
import Dont from './Dont.svelte'
import Files from './Files.svelte'
import FrameworkTabs from './FrameworkTabs.svelte'
import Heading from './Heading.svelte'
import Image from './Image.svelte'
import Link from './Link.svelte'
import Palette from './Palette.svelte'
import Pin from './Pin.svelte'
import Preview from './Preview.svelte'
import Reference from './Reference.svelte'
import States from './States.svelte'
import Steps from './Steps.svelte'
import Table from './Table.svelte'
import Token from './Token.svelte'
import Tokens from './Tokens.svelte'

/** Markdown syntax and the tags of our own. /docs/writing shows each one with its source. */
export const renderers: Record<string, Component<any> | Record<string, Component<any>>> = {
  callout: Callout,
  checkbox: Checkbox,
  code: CodeBlock,
  footnoteRef: FootnoteRef,
  footnoteSection: FootnoteSection,
  heading: Heading,
  image: Image,
  link: Link,
  table: Table,
  html: {
    badge: Badge,
    card: Card,
    cards: Cards,
    column: Column,
    columns: Columns,
    compare: Columns,
    contrast: Contrast,
    div: Div,
    do: Do,
    dont: Dont,
    files: Files,
    palette: Palette,
    pin: Pin,
    preview: Preview,
    reference: Reference,
    states: States,
    steps: Steps,
    tabs: FrameworkTabs,
    token: Token,
    tokens: Tokens,
  },
}
