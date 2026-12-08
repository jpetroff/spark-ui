'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useSliderContext } from "./use-slider-context.ts";

export interface SliderMarkerGroupBaseProps extends PolymorphicProps {}
export interface SliderMarkerGroupProps extends HTMLProps<'div'>, SliderMarkerGroupBaseProps {}

export const SliderMarkerGroup = forwardRef<HTMLDivElement, SliderMarkerGroupProps>((props, ref) => {
  const slider = useSliderContext()
  const mergedProps = mergeProps(slider.getMarkerGroupProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

SliderMarkerGroup.displayName = 'SliderMarkerGroup'
