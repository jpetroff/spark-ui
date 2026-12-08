'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTourContext } from "./use-tour-context.ts";

export interface TourArrowTipBaseProps extends PolymorphicProps {}
export interface TourArrowTipProps extends HTMLProps<'div'>, TourArrowTipBaseProps {}

export const TourArrowTip = forwardRef<HTMLDivElement, TourArrowTipProps>((props, ref) => {
  const tour = useTourContext()
  const mergedProps = mergeProps(tour.getArrowTipProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

TourArrowTip.displayName = 'TourArrowTip'
