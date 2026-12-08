'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";

export interface StepsCompletedContentBaseProps extends PolymorphicProps {}
export interface StepsCompletedContentProps extends HTMLProps<'div'>, StepsCompletedContentBaseProps {}

export const StepsCompletedContent = forwardRef<HTMLDivElement, StepsCompletedContentProps>((props, ref) => {
  const steps = useStepsContext()
  const mergedProps = mergeProps(steps.getContentProps({ index: steps.count }), props)

  return <ark.div {...mergedProps} ref={ref} />
})

StepsCompletedContent.displayName = 'StepsCompletedContent'
