'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ItemProps } from '../../common/zag/navigation-menu/index.ts'
import { ensure } from '@spark/shared/common/zag/utils/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

export interface NavigationMenuTriggerBaseProps extends Omit<ItemProps, 'value'>, PolymorphicProps {}
export interface NavigationMenuTriggerProps extends Assign<HTMLProps<'button'>, NavigationMenuTriggerBaseProps> {}

const splitItemProps = createSplitProps<ItemProps>()

export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>((props, ref) => {
  const itemContext = useNavigationMenuItemPropsContext()
  ensure(itemContext, () => 'NavigationMenu.Trigger must be used within NavigationMenu.Item')

  const value = itemContext.value
  const disabled = props.disabled ?? itemContext.disabled

  const [triggerProps, localProps] = splitItemProps({ ...props, value, disabled }, ['value', 'disabled'])
  const navigationMenu = useNavigationMenuContext()
  const mergedProps = mergeProps(navigationMenu.getTriggerProps(triggerProps), localProps)

  return <ark.button {...mergedProps} ref={ref} />
})

NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'
