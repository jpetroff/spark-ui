'use client'

import type { ReactNode } from 'react'
import { type UsePaginationContext } from "./use-pagination-context.ts";
import { usePaginationContext } from "./use-pagination-context.ts";

export interface PaginationContextProps {
  children: (context: UsePaginationContext) => ReactNode
}

export const PaginationContext = (props: PaginationContextProps) => props.children(usePaginationContext())
