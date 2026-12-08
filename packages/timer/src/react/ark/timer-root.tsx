'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { type UseTimerProps } from "./use-timer.ts";
import { useTimer } from "./use-timer.ts";
import { TimerProvider } from "./use-timer-context.ts";

export interface TimerRootBaseProps extends UseTimerProps, PolymorphicProps {}

export interface TimerRootProps extends HTMLProps<'div'>, TimerRootBaseProps {}

const splitRootProps = createSplitProps<UseTimerProps>()

export const TimerRoot = forwardRef<HTMLDivElement, TimerRootProps>((props, ref) => {
  const [useTimerProps, localProps] = splitRootProps(props, [
    'id',
    'ids',
    'autoStart',
    'interval',
    'countdown',
    'startMs',
    'targetMs',
    'translations',
    'onComplete',
    'onTick',
  ])

  const timer = useTimer(useTimerProps)
  const mergedProps = mergeProps(timer.getRootProps(), localProps)

  return (
    <TimerProvider value={timer}>
      <ark.div {...mergedProps} ref={ref} />
    </TimerProvider>
  )
})

TimerRoot.displayName = 'TimerRoot'
