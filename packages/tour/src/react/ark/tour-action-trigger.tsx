'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { StepActionTriggerProps } from '../../common/zag/tour/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTourContext } from "./use-tour-context.ts";

export interface TourActionTriggerBaseProps extends PolymorphicProps, StepActionTriggerProps {}
export interface TourActionTriggerProps extends HTMLProps<'button'>, TourActionTriggerBaseProps {}

const splitActionTriggerProps = createSplitProps<StepActionTriggerProps>()

export const TourActionTrigger = forwardRef<HTMLButtonElement, TourActionTriggerProps>((props, ref) => {
  const [actionTriggerProps, localProps] = splitActionTriggerProps(props, ['action'])
  const tour = useTourContext()
  const mergedProps = mergeProps(tour.getActionTriggerProps(actionTriggerProps), localProps)

  return (
    <ark.button {...mergedProps} ref={ref}>
      {mergedProps.children || actionTriggerProps.action.label}
    </ark.button>
  )
})

TourActionTrigger.displayName = 'TourActionTrigger'
