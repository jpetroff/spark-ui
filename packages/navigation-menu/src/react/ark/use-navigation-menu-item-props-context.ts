'use client'

import type { ItemProps } from '../../common/zag/navigation-menu/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [NavigationMenuItemPropsProvider, useNavigationMenuItemPropsContext] = createContext<ItemProps>({
  name: 'NavigationMenuItemPropsContext',
  hookName: 'useNavigationMenuItemPropsContext',
  providerName: '<NavigationMenuItemPropsProvider />',
  strict: false,
})
