'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";
import { useStepsItemPropsContext } from "./use-steps-item-props-context.ts";

export interface StepsTriggerBaseProps extends PolymorphicProps {}
export interface StepsTriggerProps extends HTMLProps<'button'>, StepsTriggerBaseProps {}

export const StepsTrigger = forwardRef<HTMLButtonElement, StepsTriggerProps>((props, ref) => {
  const steps = useStepsContext()
  const itemProps = useStepsItemPropsContext()
  const mergedProps = mergeProps(steps.getTriggerProps(itemProps), props)

  return <ark.button {...mergedProps} ref={ref} />
})

StepsTrigger.displayName = 'StepsTrigger'
