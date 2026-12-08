'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useAngleSliderContext } from "./use-angle-slider-context.ts";

export interface AngleSliderControlBaseProps extends PolymorphicProps {}
export interface AngleSliderControlProps extends HTMLProps<'div'>, AngleSliderControlBaseProps {}

export const AngleSliderControl = forwardRef<HTMLDivElement, AngleSliderControlProps>((props, ref) => {
  const angleSlider = useAngleSliderContext()
  const mergedProps = mergeProps(angleSlider.getControlProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AngleSliderControl.displayName = 'AngleSliderControl'
