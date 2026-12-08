'use client'

import type { ItemState } from '../../common/zag/rating-group/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseRatingGroupItemContext extends ItemState {}

export const [RatingGroupItemProvider, useRatingGroupItemContext] = createContext<UseRatingGroupItemContext>({
  name: 'RatingGroupItemContext',
  hookName: 'useRatingGroupItemContext',
  providerName: '<RatingGroupItemProvider />',
})
