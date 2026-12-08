import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemGroupProps } from '../../common/zag/combobox/index.ts'

export interface UseComboboxItemGroupPropsContext extends Accessor<ItemGroupProps> {}

export const [ComboboxItemGroupPropsProvider, useComboboxItemGroupPropsContext] =
  createContext<UseComboboxItemGroupPropsContext>({
    name: 'ComboboxItemGroupPropsContext',
  })
