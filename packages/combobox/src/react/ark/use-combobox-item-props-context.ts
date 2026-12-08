'use client'

import type { ItemProps } from '../../common/zag/combobox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseComboboxItemPropsContext extends ItemProps {}

export const [ComboboxItemPropsProvider, useComboboxItemPropsContext] = createContext<ItemProps>({
  name: 'ComboboxItemPropsContext',
  hookName: 'useComboboxItemPropsContext',
  providerName: '<ComboboxItemPropsProvider />',
})
