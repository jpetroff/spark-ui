import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Carousel as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/carousel-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Carousel. Subcomponents remain available as Carousel.Root, etc. */
export interface CarouselProps {
  /** Slide content in order. Give each slide its own accessible content, such as an image alt. */
  slides: Snippet[]
  /** Accessible name of the previous button. */
  prevLabel?: string
  /** Accessible name of the next button. */
  nextLabel?: string
  /** Previous button icon. Defaults to the Tabler `chevron-left` icon. */
  prevIcon?: Snippet
  /** Next button icon. Defaults to the Tabler `chevron-right` icon. */
  nextIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** page/defaultPage, onPageChange, slidesPerPage, spacing, loop, autoplay and orientation. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'slideCount'>
    /** Row with the buttons and slides. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Scrolling track props. */
    itemGroup?: Omit<ComponentProps<typeof ComponentParts.ItemGroup>, 'children'>
    /** Props shared by slides. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'index'>
    /** Previous trigger props, merged into its icon-only Button (variant="outline"). */
    prevTrigger?: Omit<ComponentProps<typeof ComponentParts.PrevTrigger>, 'children' | 'asChild'>
    /** Next trigger props, merged into its icon-only Button (variant="outline"). */
    nextTrigger?: Omit<ComponentProps<typeof ComponentParts.NextTrigger>, 'children' | 'asChild'>
    /** Page dot row props. */
    indicatorGroup?: Omit<ComponentProps<typeof ComponentParts.IndicatorGroup>, 'children'>
    /** Props shared by page dots. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children' | 'index'>
  }
}

/**
 * Editable markup lives in ./svelte/carousel-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/carousel
 * @example
 * <Carousel slides={[harbor, oldTown]} />
 */
export const Carousel = Object.assign(AssembledComponent, ComponentParts)
