import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Drawer as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/drawer-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Drawer. Subcomponents remain available as Drawer.Root, etc. */
export interface DrawerProps {
  /** Required accessible title. */
  title: Snippet
  /** Optional accessible description. */
  description?: Snippet
  /** Trigger content. */
  trigger?: Snippet
  /** Body content after the description. */
  children?: Snippet
  /** Accessible name of the close button. */
  closeLabel?: string
  /** Close button icon. Defaults to the Tabler `x` icon. */
  closeIcon?: Snippet
  /** Renders the drag handle at the leading edge. */
  showGrabber?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** open/defaultOpen, onOpenChange, swipeDirection, snapPoints, modal and closeOnInteractOutside. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Trigger props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Scrim props. */
    backdrop?: Omit<ComponentProps<typeof ComponentParts.Backdrop>, 'children'>
    /** Fixed positioning wrapper; preserve functional layout rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Panel props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Drag handle props. */
    grabber?: Omit<ComponentProps<typeof ComponentParts.Grabber>, 'children'>
    /** Title props. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Description props. */
    description?: Omit<ComponentProps<typeof ComponentParts.Description>, 'children'>
    /** Close button props. */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children'>
  }
}

/**
 * Editable markup lives in ./svelte/drawer-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/drawer
 * @example
 * <Drawer>{#snippet title()}Filters{/snippet}…</Drawer>
 */
export const Drawer = Object.assign(AssembledComponent, ComponentParts)
