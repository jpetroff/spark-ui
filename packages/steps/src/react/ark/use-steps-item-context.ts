'use client'

import type { ItemState } from '../../common/zag/steps/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseStepsItemContext extends ItemState {}

export const [StepsItemProvider, useStepsItemContext] = createContext<UseStepsItemContext>({
  name: 'StepsItemContext',
  hookName: 'useStepsItemContext',
  providerName: '<StepsItem />',
})
