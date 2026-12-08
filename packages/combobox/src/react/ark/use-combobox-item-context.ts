'use client'

import type { ItemState } from '../../common/zag/combobox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseComboboxItemContext extends ItemState {}

export const [ComboboxItemProvider, useComboboxItemContext] = createContext<UseComboboxItemContext>({
  name: 'ComboboxItemContext',
  hookName: 'useComboboxItemContext',
  providerName: '<ComboboxItemProvider />',
})
