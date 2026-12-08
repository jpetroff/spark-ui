'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseSliderReturn } from "./use-slider.ts";

export interface UseSliderContext extends UseSliderReturn {}

export const [SliderProvider, useSliderContext] = createContext<UseSliderContext>({
  name: 'SliderContext',
  hookName: 'useSliderContext',
  providerName: '<SliderProvider />',
})
