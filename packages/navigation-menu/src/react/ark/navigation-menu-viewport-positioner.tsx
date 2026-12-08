'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ViewportProps } from '../../common/zag/navigation-menu/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
import { NavigationMenuViewportPropsProvider } from "./use-navigation-menu-viewport-props-context.ts";

export interface NavigationMenuViewportPositionerBaseProps extends ViewportProps, PolymorphicProps {}
export interface NavigationMenuViewportPositionerProps
  extends HTMLProps<'div'>, NavigationMenuViewportPositionerBaseProps {}

const splitViewportProps = createSplitProps<ViewportProps>()

export const NavigationMenuViewportPositioner = forwardRef<HTMLDivElement, NavigationMenuViewportPositionerProps>(
  (props, ref) => {
    const [viewportProps, localProps] = splitViewportProps(props, ['align'])
    const navigationMenu = useNavigationMenuContext()
    const mergedProps = mergeProps(navigationMenu.getViewportPositionerProps(viewportProps), localProps)

    return (
      <NavigationMenuViewportPropsProvider value={viewportProps}>
        <ark.div {...mergedProps} ref={ref} />
      </NavigationMenuViewportPropsProvider>
    )
  },
)

NavigationMenuViewportPositioner.displayName = 'NavigationMenuViewportPositioner'
