'use client'

import type { ChannelProps } from '../../common/zag/color-picker/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { ColorPickerChannelPropsProvider } from "./use-color-picker-channel-props-context.ts";
import { useColorPickerContext } from "./use-color-picker-context.ts";
import { useColorPickerFormatPropsContext } from "./use-color-picker-format-context.ts";

export interface ColorPickerChannelSliderBaseProps extends ChannelProps, PolymorphicProps {}
export interface ColorPickerChannelSliderProps extends HTMLProps<'div'>, ColorPickerChannelSliderBaseProps {}

const splitChannelProps = createSplitProps<ChannelProps>()

export const ColorPickerChannelSlider = forwardRef<HTMLDivElement, ColorPickerChannelSliderProps>((props, ref) => {
  const [channelProps, localProps] = splitChannelProps(props, ['channel', 'orientation'])

  const colorPicker = useColorPickerContext()

  const formatProps = useColorPickerFormatPropsContext()
  const channelSliderProps = { ...channelProps, ...formatProps }

  const mergedProps = mergeProps(colorPicker.getChannelSliderProps(channelSliderProps), localProps)

  return (
    <ColorPickerChannelPropsProvider value={channelProps}>
      <ark.div {...mergedProps} ref={ref} />
    </ColorPickerChannelPropsProvider>
  )
})

ColorPickerChannelSlider.displayName = 'ColorPickerChannelSlider'
