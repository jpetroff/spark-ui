'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTourContext } from "./use-tour-context.ts";

export interface TourDescriptionBaseProps extends PolymorphicProps {}
export interface TourDescriptionProps extends HTMLProps<'div'>, TourDescriptionBaseProps {}

export const TourDescription = forwardRef<HTMLDivElement, TourDescriptionProps>((props, ref) => {
  const tour = useTourContext()
  const mergedProps = mergeProps(tour.getDescriptionProps(), props)

  return (
    <ark.div {...mergedProps} ref={ref}>
      {mergedProps.children || tour.step?.description}
    </ark.div>
  )
})

TourDescription.displayName = 'TourDescription'
