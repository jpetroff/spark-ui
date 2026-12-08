import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { SwatchProps } from '../../common/zag/color-picker/index.ts'

export interface UseColorPickerSwatchPropsContext extends Accessor<SwatchProps> {}

export const [ColorPickerSwatchPropsProvider, useColorPickerSwatchPropsContext] =
  createContext<UseColorPickerSwatchPropsContext>({
    name: 'ColorPickerSwatchPropsContext',
    hookName: 'useColorPickerSwatchPropsContext',
    providerName: '<ColorPickerSwatchPropsProvider />',
    strict: false,
  })
