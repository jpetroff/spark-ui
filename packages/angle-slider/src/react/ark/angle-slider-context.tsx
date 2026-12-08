'use client'

import type { ReactNode } from 'react'
import { type UseAngleSliderContext } from "./use-angle-slider-context.ts";
import { useAngleSliderContext } from "./use-angle-slider-context.ts";

export interface AngleSliderContextProps {
  children: (context: UseAngleSliderContext) => ReactNode
}

export const AngleSliderContext = (props: AngleSliderContextProps) => props.children(useAngleSliderContext())
