'use client'

import type { SwatchProps } from '../../common/zag/color-picker/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useColorPickerContext } from "./use-color-picker-context.ts";
import { ColorPickerSwatchPropsProvider } from "./use-color-picker-swatch-props-context.ts";

interface ValueSwatchProps extends Omit<SwatchProps, 'value'> {}

export interface ColorPickerValueSwatchBaseProps extends ValueSwatchProps, PolymorphicProps {}
export interface ColorPickerValueSwatchProps extends HTMLProps<'div'>, ColorPickerValueSwatchBaseProps {}

const splitValueSwatchProps = createSplitProps<ValueSwatchProps>()

export const ColorPickerValueSwatch = forwardRef<HTMLDivElement, ColorPickerValueSwatchProps>((props, ref) => {
  const [{ respectAlpha }, localProps] = splitValueSwatchProps(props, ['respectAlpha'])
  const colorPicker = useColorPickerContext()
  const swatchProps = {
    respectAlpha,
    value: colorPicker.valueAsString,
  }
  const mergedProps = mergeProps(colorPicker.getSwatchProps(swatchProps), localProps)

  return (
    <ColorPickerSwatchPropsProvider value={swatchProps}>
      <ark.div {...mergedProps} ref={ref} />
    </ColorPickerSwatchPropsProvider>
  )
})

ColorPickerValueSwatch.displayName = 'ColorPickerValueSwatch'
