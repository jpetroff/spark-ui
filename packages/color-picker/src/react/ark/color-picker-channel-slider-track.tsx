'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useColorPickerChannelPropsContext } from "./use-color-picker-channel-props-context.ts";
import { useColorPickerContext } from "./use-color-picker-context.ts";
import { useColorPickerFormatPropsContext } from "./use-color-picker-format-context.ts";

export interface ColorPickerChannelSliderTrackBaseProps extends PolymorphicProps {}
export interface ColorPickerChannelSliderTrackProps extends HTMLProps<'div'>, ColorPickerChannelSliderTrackBaseProps {}

export const ColorPickerChannelSliderTrack = forwardRef<HTMLDivElement, ColorPickerChannelSliderTrackProps>(
  (props, ref) => {
    const colorPicker = useColorPickerContext()

    const channelProps = useColorPickerChannelPropsContext()
    const formatProps = useColorPickerFormatPropsContext()
    const channelSliderProps = { ...channelProps, ...formatProps }

    const mergedProps = mergeProps(colorPicker.getChannelSliderTrackProps(channelSliderProps), props)

    return <ark.div {...mergedProps} ref={ref} />
  },
)

ColorPickerChannelSliderTrack.displayName = 'ColorPickerChannelSliderTrack'
