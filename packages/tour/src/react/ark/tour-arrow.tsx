'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTourContext } from "./use-tour-context.ts";

export interface TourArrowBaseProps extends PolymorphicProps {}
export interface TourArrowProps extends HTMLProps<'div'>, TourArrowBaseProps {}

export const TourArrow = forwardRef<HTMLDivElement, TourArrowProps>((props, ref) => {
  const tour = useTourContext()
  const mergedProps = mergeProps(tour.getArrowProps(), props)

  return tour.step?.arrow ? <ark.div {...mergedProps} ref={ref} /> : null
})

TourArrow.displayName = 'TourArrow'
