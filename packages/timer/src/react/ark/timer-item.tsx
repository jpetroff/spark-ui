'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ItemProps } from '../../common/zag/timer/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTimerContext } from "./use-timer-context.ts";

export interface TimerItemBaseProps extends ItemProps, PolymorphicProps {}
export interface TimerItemProps extends HTMLProps<'div'>, TimerItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const TimerItem = forwardRef<HTMLDivElement, TimerItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['type'])
  const timer = useTimerContext()

  const mergedProps = mergeProps(timer.getItemProps(itemProps), localProps)

  return (
    <ark.div {...mergedProps} ref={ref}>
      {timer.formattedTime[itemProps.type]}
    </ark.div>
  )
})

TimerItem.displayName = 'TimerItem'
