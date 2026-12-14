'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";
import { useAngleSliderContext } from "./use-angle-slider-context.ts";

export interface AngleSliderThumbBaseProps extends PolymorphicProps {}
export interface AngleSliderThumbProps extends HTMLProps<'div'>, AngleSliderThumbBaseProps {}

export const AngleSliderThumb = forwardRef<HTMLDivElement, AngleSliderThumbProps>((props, ref) => {
  const angleSlider = useAngleSliderContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const mergedProps = mergeProps({ 'aria-describedby': field?.ariaDescribedby }, angleSlider.getThumbProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

AngleSliderThumb.displayName = 'AngleSliderThumb'
