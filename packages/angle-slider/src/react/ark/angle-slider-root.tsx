'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { type UseAngleSliderProps } from "./use-angle-slider.ts";
import { useAngleSlider } from "./use-angle-slider.ts";
import { AngleSliderProvider } from "./use-angle-slider-context.ts";

export interface AngleSliderRootBaseProps extends UseAngleSliderProps, PolymorphicProps {}

export interface AngleSliderRootProps extends Assign<HTMLProps<'div'>, AngleSliderRootBaseProps> {}

const splitRootProps = createSplitProps<UseAngleSliderProps>()

export const AngleSliderRoot = forwardRef<HTMLDivElement, AngleSliderRootProps>((props, ref) => {
  const [useAngleSliderProps, localProps] = splitRootProps(props, [
    'id',
    'ids',
    'name',
    'invalid',
    'readOnly',
    'disabled',
    'onValueChangeEnd',
    'onValueChange',
    'defaultValue',
    'value',
    'step',
    'aria-label',
    'aria-labelledby',
  ])

  const angleSlider = useAngleSlider(useAngleSliderProps)
  const mergedProps = mergeProps(angleSlider.getRootProps(), localProps)

  return (
    <AngleSliderProvider value={angleSlider}>
      <ark.div {...mergedProps} ref={ref} />
    </AngleSliderProvider>
  )
})

AngleSliderRoot.displayName = 'AngleSliderRoot'
