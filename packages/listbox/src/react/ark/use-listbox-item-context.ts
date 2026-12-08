'use client'

import type { ItemState } from '../../common/zag/listbox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseListboxItemContext extends ItemState {}

export const [ListboxItemProvider, useListboxItemContext] = createContext<UseListboxItemContext>({
  name: 'ListboxItemContext',
  hookName: 'useListboxItemContext',
  providerName: '<ListboxItemProvider />',
})
