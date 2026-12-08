import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseRatingGroupReturn } from "./use-rating-group.svelte.ts";

export interface UseRatingGroupContext extends UseRatingGroupReturn {}

export const [RatingGroupProvider, useRatingGroupContext] = createContext<UseRatingGroupContext>({
  name: 'RatingGroupContext',
  hookName: 'useRatingGroupContext',
  providerName: '<RatingGroupProvider />',
})
