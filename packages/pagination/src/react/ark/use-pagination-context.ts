'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UsePaginationReturn } from "./use-pagination.ts";

export interface UsePaginationContext extends UsePaginationReturn {}

export const [PaginationProvider, usePaginationContext] = createContext<UsePaginationContext>({
  name: 'PaginationContext',
  hookName: 'usePaginationContext',
  providerName: '<PaginationProvider />',
})
