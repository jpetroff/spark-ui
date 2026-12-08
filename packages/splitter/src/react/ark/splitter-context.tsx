'use client'

import type { ReactNode } from 'react'
import { type UseSplitterContext } from "./use-splitter-context.ts";
import { useSplitterContext } from "./use-splitter-context.ts";

export interface SplitterContextProps {
  children: (context: UseSplitterContext) => ReactNode
}

export const SplitterContext = (props: SplitterContextProps) => props.children(useSplitterContext())
