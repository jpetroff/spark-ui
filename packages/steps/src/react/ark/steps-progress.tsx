'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";

export interface StepsProgressBaseProps extends PolymorphicProps {}
export interface StepsProgressProps extends HTMLProps<'div'>, StepsProgressBaseProps {}

export const StepsProgress = forwardRef<HTMLDivElement, StepsProgressProps>((props, ref) => {
  const steps = useStepsContext()
  const mergedProps = mergeProps(steps.getProgressProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

StepsProgress.displayName = 'StepsProgress'
