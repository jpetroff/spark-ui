'use client'

import type { ItemGroupProps } from '../../common/zag/listbox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseListboxItemGroupPropsContext extends ItemGroupProps {}

export const [ListboxItemGroupPropsProvider, useListboxItemGroupPropsContext] = createContext<ItemGroupProps>({
  name: 'ListboxItemGroupPropsContext',
  hookName: 'useListboxItemGroupPropsContext',
  providerName: '<ListboxItemGroupPropsProvider />',
})
