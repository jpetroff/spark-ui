'use client'

import type { ReactNode } from 'react'
import { type UseCarouselContext } from "./use-carousel-context.ts";
import { useCarouselContext } from "./use-carousel-context.ts";

export interface CarouselContextProps {
  children: (context: UseCarouselContext) => ReactNode
}

export const CarouselContext = (props: CarouselContextProps) => props.children(useCarouselContext())
