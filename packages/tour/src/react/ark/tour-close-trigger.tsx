'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTourContext } from "./use-tour-context.ts";

export interface TourCloseTriggerBaseProps extends PolymorphicProps {}
export interface TourCloseTriggerProps extends HTMLProps<'button'>, TourCloseTriggerBaseProps {}

export const TourCloseTrigger = forwardRef<HTMLButtonElement, TourCloseTriggerProps>((props, ref) => {
  const tour = useTourContext()
  const mergedProps = mergeProps(tour.getCloseTriggerProps(), props)

  return <ark.button {...mergedProps} ref={ref} />
})

TourCloseTrigger.displayName = 'TourCloseTrigger'
