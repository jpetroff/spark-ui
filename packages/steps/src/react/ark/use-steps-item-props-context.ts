'use client'

import type { ItemProps } from '../../common/zag/steps/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseStepsItemPropsContext extends ItemProps {}

export const [StepsItemPropsProvider, useStepsItemPropsContext] = createContext<UseStepsItemPropsContext>({
  name: 'StepsItemPropsContext',
  hookName: 'useStepsItemPropsContext',
  providerName: '<StepsItemPropsProvider />',
})
