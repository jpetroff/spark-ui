'use client'

import type { ViewportProps } from '../../common/zag/navigation-menu/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [NavigationMenuViewportPropsProvider, useNavigationMenuViewportPropsContext] =
  createContext<ViewportProps>({
    name: 'NavigationMenuViewportPropsContext',
    hookName: 'useNavigationMenuViewportPropsContext',
    providerName: '<NavigationMenuViewportPropsProvider />',
    strict: false,
  })
