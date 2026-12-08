'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseRatingGroupReturn } from "./use-rating-group.ts";

export interface UseRatingGroupContext extends UseRatingGroupReturn {}

export const [RatingGroupProvider, useRatingGroupContext] = createContext<UseRatingGroupContext>({
  name: 'RatingGroupContext',
  hookName: 'useRatingGroupContext',
  providerName: '<RatingGroupProvider />',
})
