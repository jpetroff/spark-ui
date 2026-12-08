'use client'

import type { DrawerStackApi } from '../../common/zag/drawer/index.ts'
import type { PropTypes } from '@spark/shared/react/zag/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseDrawerStackContext extends DrawerStackApi<PropTypes> {}

export const [DrawerStackProvider, useDrawerStackContext] = createContext<UseDrawerStackContext>({
  name: 'DrawerStackContext',
  hookName: 'useDrawerStackContext',
  providerName: '<DrawerStackProvider />',
})
