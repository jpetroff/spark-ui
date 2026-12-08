'use client'

import type { ItemGroupProps } from '../../common/zag/combobox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseComboboxItemGroupPropsContext extends ItemGroupProps {}

export const [ComboboxItemGroupPropsProvider, useComboboxItemGroupPropsContext] = createContext<ItemGroupProps>({
  name: 'ComboboxItemGroupPropsContext',
  hookName: 'useComboboxItemGroupPropsContext',
  providerName: '<ComboboxItemGroupPropsProvider />',
})
