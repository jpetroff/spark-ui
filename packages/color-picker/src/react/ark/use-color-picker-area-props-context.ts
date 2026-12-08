'use client'

import type { AreaProps } from '../../common/zag/color-picker/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseColorPickerAreaPropsContext extends AreaProps {}

export const [ColorPickerAreaPropsProvider, useColorPickerAreaPropsContext] =
  createContext<UseColorPickerAreaPropsContext>({
    name: 'ColorPickerAreaContext',
    hookName: 'useColorPickerAreaContext',
    providerName: '<ColorPickerAreaProvider />',
  })
