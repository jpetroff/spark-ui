'use client'

import { forwardRef, useMemo } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { carouselAnatomy } from "./carousel.anatomy.ts";
import { useCarouselContext } from "./use-carousel-context.ts";

const parts = carouselAnatomy.build()

export interface CarouselProgressTextBaseProps extends PolymorphicProps {}
export interface CarouselProgressTextProps extends HTMLProps<'span'>, CarouselProgressTextBaseProps {}

export const CarouselProgressText = forwardRef<HTMLSpanElement, CarouselProgressTextProps>((props, ref) => {
  const carousel = useCarouselContext()

  const progressText = useMemo(() => {
    const currentPage = carousel.page + 1
    const totalPages = carousel.pageSnapPoints.length
    return `${currentPage} / ${totalPages}`
  }, [carousel.page, carousel.pageSnapPoints.length])

  return (
    <ark.span ref={ref} {...parts.progressText.attrs} {...props}>
      {props.children || progressText}
    </ark.span>
  )
})

CarouselProgressText.displayName = 'CarouselProgressText'
