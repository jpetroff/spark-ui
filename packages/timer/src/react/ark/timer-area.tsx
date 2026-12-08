'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTimerContext } from "./use-timer-context.ts";

export interface TimerAreaBaseProps extends PolymorphicProps {}
export interface TimerAreaProps extends HTMLProps<'div'>, TimerAreaBaseProps {}

export const TimerArea = forwardRef<HTMLDivElement, TimerAreaProps>((props, ref) => {
  const timer = useTimerContext()
  const mergedProps = mergeProps(timer.getAreaProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

TimerArea.displayName = 'TimerArea'
