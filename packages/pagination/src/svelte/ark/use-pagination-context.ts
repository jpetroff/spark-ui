import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UsePaginationReturn } from "./use-pagination.svelte.ts";

export interface UsePaginationContext extends UsePaginationReturn {}

export const [PaginationProvider, usePaginationContext] = createContext<UsePaginationContext>({
  name: 'PaginationContext',
  hookName: 'usePaginationContext',
  providerName: '<PaginationProvider />',
})
