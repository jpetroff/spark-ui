'use client'

import type { ItemProps } from '../../common/zag/listbox/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [ListboxItemPropsProvider, useListboxItemPropsContext] = createContext<ItemProps>({
  name: 'ListboxItemPropsContext',
  hookName: 'useListboxItemPropsContext',
  providerName: '<ListboxItemPropsProvider />',
})
