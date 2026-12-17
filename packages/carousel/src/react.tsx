'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Carousel as ComponentParts } from './react/ark/index.ts'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

/** Editable assembled Carousel. Subcomponents remain available as Carousel.Root, etc. */
export interface CarouselProps {
  /** Slide content in order. Give each slide its own accessible content, such as an image alt. */
  slides: ReactNode[]
  /** Accessible name of the previous button. */
  prevLabel?: string
  /** Accessible name of the next button. */
  nextLabel?: string
  /** Previous button icon. Defaults to the Tabler `chevron-left` icon. */
  prevIcon?: ReactNode
  /** Next button icon. Defaults to the Tabler `chevron-right` icon. */
  nextIcon?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/carousel
 * @example
 * <Carousel slides={[<img src="/a.jpg" alt="Harbor at dawn" />, <img src="/b.jpg" alt="Old town" />]} />
 */
export const Carousel = Object.assign(function Carousel({
  slides,
  prevLabel = 'Previous slide',
  nextLabel = 'Next slide',
  prevIcon = <IconChevronLeft />,
  nextIcon = <IconChevronRight />,
  parts = {},
}: CarouselProps) {
  return (
    <ComponentParts.Root {...parts.root} slideCount={slides.length}>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.PrevTrigger aria-label={prevLabel} {...parts.prevTrigger} asChild>
          <Button variant="outline" icon={prevIcon} />
        </ComponentParts.PrevTrigger>
        <ComponentParts.ItemGroup {...parts.itemGroup}>
          {slides.map((slide, index) => (
            <ComponentParts.Item {...parts.item} key={index} index={index}>
              {slide}
            </ComponentParts.Item>
          ))}
        </ComponentParts.ItemGroup>
        <ComponentParts.NextTrigger aria-label={nextLabel} {...parts.nextTrigger} asChild>
          <Button variant="outline" icon={nextIcon} />
        </ComponentParts.NextTrigger>
      </ComponentParts.Control>
      <ComponentParts.IndicatorGroup {...parts.indicatorGroup}>
        <ComponentParts.Context>
          {(carousel) =>
            carousel.pageSnapPoints.map((_, index) => (
              <ComponentParts.Indicator {...parts.indicator} key={index} index={index} />
            ))
          }
        </ComponentParts.Context>
      </ComponentParts.IndicatorGroup>
    </ComponentParts.Root>
  )
}, ComponentParts)
