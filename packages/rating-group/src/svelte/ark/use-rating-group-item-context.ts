import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemState } from '../../common/zag/rating-group/index.ts'

export interface UseRatingGroupItemContext extends Accessor<ItemState> {}

export const [RatingGroupItemProvider, useRatingGroupItemContext] = createContext<UseRatingGroupItemContext>({
  name: 'RatingGroupItemContext',
  hookName: 'useRatingGroupItemContext',
  providerName: '<RatingGroupItemProvider />',
})
