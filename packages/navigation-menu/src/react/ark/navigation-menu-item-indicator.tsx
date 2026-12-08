'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

export interface NavigationMenuItemIndicatorBaseProps extends PolymorphicProps {}
export interface NavigationMenuItemIndicatorProps extends HTMLProps<'div'>, NavigationMenuItemIndicatorBaseProps {}

export const NavigationMenuItemIndicator = forwardRef<HTMLDivElement, NavigationMenuItemIndicatorProps>(
  (props, ref) => {
    const navigationMenu = useNavigationMenuContext()
    const itemProps = useNavigationMenuItemPropsContext()
    const mergedProps = mergeProps(navigationMenu.getItemIndicatorProps(itemProps), props)

    return <ark.div {...mergedProps} ref={ref} />
  },
)

NavigationMenuItemIndicator.displayName = 'NavigationMenuItemIndicator'
