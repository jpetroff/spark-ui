'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ItemProps } from '../../common/zag/steps/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useStepsContext } from "./use-steps-context.ts";

export interface StepsContentBaseProps extends PolymorphicProps, ItemProps {}
export interface StepsContentProps extends HTMLProps<'div'>, StepsContentBaseProps {}

const splitContentProps = createSplitProps<ItemProps>()

export const StepsContent = forwardRef<HTMLDivElement, StepsContentProps>((props, ref) => {
  const [itemProps, localProps] = splitContentProps(props, ['index'])
  const steps = useStepsContext()
  const mergedProps = mergeProps(steps.getContentProps(itemProps), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

StepsContent.displayName = 'StepsContent'
