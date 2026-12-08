import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ColorFormat } from '../../common/zag/color-picker/index.ts'

export interface UseColorPickerFormatPropsContext extends Accessor<{ format?: ColorFormat }> {}

const EMPTY_OBJ = {}

export const [ColorPickerFormatPropsProvider, useColorPickerFormatPropsContext] =
  createContext<UseColorPickerFormatPropsContext>({
    name: 'ColorPickerFormatContext',
    hookName: 'useColorPickerFormatPropsContext',
    providerName: '<ColorPickerFormatPropsProvider />',
    strict: false,
    defaultValue: () => EMPTY_OBJ,
  })
