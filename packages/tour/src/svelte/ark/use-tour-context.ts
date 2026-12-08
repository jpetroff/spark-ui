import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { PropTypes } from '@spark/shared/svelte/zag/index.ts'
import type * as tour from '../../common/zag/tour/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseTourContext extends Accessor<tour.Api<PropTypes>> {}

export const [TourProvider, useTourContext] = createContext<UseTourContext>({
  name: 'TourContext',
  hookName: 'useTourContext',
  providerName: '<TourProvider />',
})
