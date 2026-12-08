'use client'

import type { ReactNode } from 'react'
import { type UseSliderContext } from "./use-slider-context.ts";
import { useSliderContext } from "./use-slider-context.ts";

export interface SliderContextProps {
  children: (context: UseSliderContext) => ReactNode
}

export const SliderContext = (props: SliderContextProps) => props.children(useSliderContext())
