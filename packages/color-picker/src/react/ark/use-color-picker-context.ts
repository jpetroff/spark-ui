'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseColorPickerReturn } from "./use-color-picker.ts";

export interface UseColorPickerContext extends UseColorPickerReturn {}

export const [ColorPickerProvider, useColorPickerContext] = createContext<UseColorPickerContext>({
  name: 'ColorPickerContext',
  hookName: 'useColorPickerContext',
  providerName: '<ColorPickerProvider />',
})
