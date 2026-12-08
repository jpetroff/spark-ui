'use client'

import type { MarkerProps } from '../../common/zag/angle-slider/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useAngleSliderContext } from "./use-angle-slider-context.ts";

export interface AngleSliderMarkerBaseProps extends MarkerProps, PolymorphicProps {}
export interface AngleSliderMarkerProps extends Assign<HTMLProps<'span'>, AngleSliderMarkerBaseProps> {}

const splitMarkerProps = createSplitProps<MarkerProps>()

export const AngleSliderMarker = forwardRef<HTMLSpanElement, AngleSliderMarkerProps>((props, ref) => {
  const [markerProps, localProps] = splitMarkerProps(props, ['value'])

  const angleSlider = useAngleSliderContext()
  const mergedProps = mergeProps(angleSlider.getMarkerProps(markerProps), localProps)

  return <ark.span {...mergedProps} ref={ref} />
})

AngleSliderMarker.displayName = 'AngleSliderMarker'
