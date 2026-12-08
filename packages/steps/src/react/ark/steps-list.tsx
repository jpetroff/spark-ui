'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";

export interface StepsListBaseProps extends PolymorphicProps {}
export interface StepsListProps extends HTMLProps<'div'>, StepsListBaseProps {}

export const StepsList = forwardRef<HTMLDivElement, StepsListProps>((props, ref) => {
  const steps = useStepsContext()
  const mergedProps = mergeProps(steps.getListProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

StepsList.displayName = 'StepsList'
