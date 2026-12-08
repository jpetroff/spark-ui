'use client'

import type { ReactNode } from 'react'
import { type UseProgressContext } from "./use-progress-context.ts";
import { useProgressContext } from "./use-progress-context.ts";

export interface ProgressContextProps {
  children: (context: UseProgressContext) => ReactNode
}

export const ProgressContext = (props: ProgressContextProps) => props.children(useProgressContext())
