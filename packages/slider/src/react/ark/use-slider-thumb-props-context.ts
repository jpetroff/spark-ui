'use client'

import type { ThumbProps } from '../../common/zag/slider/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [SliderThumbPropsProvider, useSliderThumbPropsContext] = createContext<ThumbProps>({
  name: 'SliderThumbPropsContext',
  hookName: 'useSliderThumbPropsContext',
  providerName: '<SliderThumbPropsProvider />',
})
