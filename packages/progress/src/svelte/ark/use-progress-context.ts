import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseProgressReturn } from "./use-progress.svelte.ts";

export interface UseProgressContext extends UseProgressReturn {}
export const [ProgressProvider, useProgressContext] = createContext<UseProgressContext>({
  name: 'ProgressContext',
})
