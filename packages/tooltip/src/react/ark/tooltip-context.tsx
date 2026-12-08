'use client'

import type { ReactNode } from 'react'
import { type UseTooltipContext } from "./use-tooltip-context.ts";
import { useTooltipContext } from "./use-tooltip-context.ts";

export interface TooltipContextProps {
  children: (context: UseTooltipContext) => ReactNode
}

export const TooltipContext = (props: TooltipContextProps) => props.children(useTooltipContext())
