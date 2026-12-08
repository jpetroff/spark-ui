'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";
import { useStepsItemPropsContext } from "./use-steps-item-props-context.ts";

export interface StepsSeparatorBaseProps extends PolymorphicProps {}
export interface StepsSeparatorProps extends HTMLProps<'div'>, StepsSeparatorBaseProps {}

export const StepsSeparator = forwardRef<HTMLDivElement, StepsSeparatorProps>((props, ref) => {
  const steps = useStepsContext()
  const itemProps = useStepsItemPropsContext()
  const mergedProps = mergeProps(steps.getSeparatorProps(itemProps), props)

  return <ark.div {...mergedProps} ref={ref} />
})

StepsSeparator.displayName = 'StepsSeparator'
