import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Clipboard as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/clipboard-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Clipboard. Subcomponents remain available as Clipboard.Root, etc. */
export interface ClipboardProps {
  /** Label for the read-only value. */
  label: Snippet
  /** Accessible name of the copy button. */
  copyLabel?: string
  /** Text announced and shown after copying. */
  copiedLabel?: string
  /** Copy button icon. Defaults to the Tabler `copy` icon. */
  icon?: Snippet
  /** Icon shown after copying. Defaults to the Tabler `check` icon. */
  copiedIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue, onStatusChange and timeout. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row that holds the input and trigger. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Read-only input props. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Copy button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Icon swap props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children' | 'copied'>
  }
}

/**
 * Editable markup lives in ./svelte/clipboard-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/clipboard
 * @example
 * <Clipboard parts={{ root: { defaultValue: "https://example.com/invite" } }}>{#snippet label()}Invite link{/snippet}</Clipboard>
 */
export const Clipboard = Object.assign(AssembledComponent, ComponentParts)
