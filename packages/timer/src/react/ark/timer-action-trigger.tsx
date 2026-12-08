'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ActionTriggerProps } from '../../common/zag/timer/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTimerContext } from "./use-timer-context.ts";

export interface TimerActionTriggerBaseProps extends ActionTriggerProps, PolymorphicProps {}
export interface TimerActionTriggerProps extends HTMLProps<'button'>, TimerActionTriggerBaseProps {}

const splitActionTriggerProps = createSplitProps<ActionTriggerProps>()

export const TimerActionTrigger = forwardRef<HTMLButtonElement, TimerActionTriggerProps>((props, ref) => {
  const [actionTriggerProps, localProps] = splitActionTriggerProps(props, ['action'])
  const timer = useTimerContext()
  const mergedProps = mergeProps(timer.getActionTriggerProps(actionTriggerProps), localProps)

  return <ark.button {...mergedProps} ref={ref} />
})

TimerActionTrigger.displayName = 'TimerActionTrigger'
