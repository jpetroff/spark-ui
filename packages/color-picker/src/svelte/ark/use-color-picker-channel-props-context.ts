import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ChannelProps } from '../../common/zag/color-picker/index.ts'

export interface UseColorPickerChannelPropsContext extends Accessor<ChannelProps> {}

export const [ColorPickerChannelPropsProvider, useColorPickerChannelPropsContext] =
  createContext<UseColorPickerChannelPropsContext>({
    name: 'ColorPickerChannelPropsContext',
    hookName: 'useColorPickerChannelPropsContext',
    providerName: '<ColorPickerChannelPropsProvider />',
    strict: false,
  })
