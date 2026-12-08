'use client'

import type { ReactNode } from 'react'
import { type UseMarqueeContext } from "./use-marquee-context.ts";
import { useMarqueeContext } from "./use-marquee-context.ts";

export interface MarqueeContextProps {
  children: (context: UseMarqueeContext) => ReactNode
}

export const MarqueeContext = (props: MarqueeContextProps) => props.children(useMarqueeContext())
