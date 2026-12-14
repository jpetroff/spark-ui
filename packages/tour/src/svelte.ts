import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Tour as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tour-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Tour. Subcomponents remain available as Tour.Root, etc. */
export interface TourProps {
  /**
   * The tour returned by useTour({ steps }). Start it with tour.start(). Mount this component at
   * document level, or wrap it in Portal, so the backdrop covers the page.
   */
  tour: ComponentProps<typeof ComponentParts.Root>['tour']
  /** Accessible name of the close button. */
  closeLabel?: string
  /** Close button icon. Defaults to the Tabler `x` icon. */
  closeIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Presence options such as lazyMount and unmountOnExit. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'tour'>
    /** Page scrim props. */
    backdrop?: Omit<ComponentProps<typeof ComponentParts.Backdrop>, 'children'>
    /** Target highlight props. */
    spotlight?: Omit<ComponentProps<typeof ComponentParts.Spotlight>, 'children'>
    /** Positioning wrapper props; preserve functional positioning rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Step panel props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Close button props. */
    closeTrigger?: Omit<ComponentProps<typeof ComponentParts.CloseTrigger>, 'children'>
    /** Step title props; the text comes from the step. */
    title?: Omit<ComponentProps<typeof ComponentParts.Title>, 'children'>
    /** Step description props; the text comes from the step. */
    description?: Omit<ComponentProps<typeof ComponentParts.Description>, 'children'>
    /** "Step 1 of 3" props. */
    progressText?: Omit<ComponentProps<typeof ComponentParts.ProgressText>, 'children'>
    /** Action row props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by step actions; each action comes from the step. */
    actionTrigger?: Omit<ComponentProps<typeof ComponentParts.ActionTrigger>, 'children' | 'action'>
  }
}

/**
 * Editable markup lives in ./svelte/tour-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tour
 * @example
 * const tour = useTour({ steps })
 * <Tour {tour} />
 */
export const Tour = Object.assign(AssembledComponent, ComponentParts)
