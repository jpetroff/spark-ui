'use client'

import type { PropTypes } from '@spark/shared/react/zag/index.ts'
import type * as tour from '../../common/zag/tour/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseTourContext extends tour.Api<PropTypes> {}

export const [TourProvider, useTourContext] = createContext<UseTourContext>({
  name: 'TourContext',
  hookName: 'useTourContext',
  providerName: '<TourProvider />',
})
