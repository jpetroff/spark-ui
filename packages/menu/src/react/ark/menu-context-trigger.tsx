'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { TriggerProps } from '../../common/zag/menu/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useMenuContext } from "./use-menu-context.ts";

export interface MenuContextTriggerBaseProps extends TriggerProps, PolymorphicProps {}
export interface MenuContextTriggerProps extends Assign<HTMLProps<'button'>, MenuContextTriggerBaseProps> {}

const splitContextTriggerProps = createSplitProps<TriggerProps>()

export const MenuContextTrigger = forwardRef<HTMLButtonElement, MenuContextTriggerProps>((props, ref) => {
  const [contextTriggerProps, localProps] = splitContextTriggerProps(props, ['value'])
  const menu = useMenuContext()
  const mergedProps = mergeProps(menu.getContextTriggerProps(contextTriggerProps), localProps)

  return <ark.button {...mergedProps} ref={ref} />
})

MenuContextTrigger.displayName = 'MenuContextTrigger'
