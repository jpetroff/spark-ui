import type { ReactNode } from 'react'
import { type UseTocContext } from "./use-toc-context.ts";
import { useTocContext } from "./use-toc-context.ts";

export interface TocContextProps {
  children: (context: UseTocContext) => ReactNode
}

export const TocContext = (props: TocContextProps) => props.children(useTocContext())
