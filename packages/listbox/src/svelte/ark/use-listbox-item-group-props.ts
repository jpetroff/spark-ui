import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { ItemGroupProps } from '../../common/zag/listbox/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseListboxItemGroupPropsContext extends Accessor<ItemGroupProps> {}

export const [ListboxItemGroupPropsProvider, useListboxItemGroupPropsContext] =
  createContext<UseListboxItemGroupPropsContext>({
    name: 'ListboxItemGroupPropsContext',
    hookName: 'useListboxItemGroupPropsContext',
    providerName: '<ListboxItemGroupPropsProvider />',
  })
