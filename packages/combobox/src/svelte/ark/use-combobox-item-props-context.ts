import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemProps } from '../../common/zag/combobox/index.ts'

export interface UseComboboxItemPropsContext extends Accessor<ItemProps> {}

export const [ComboboxItemPropsProvider, useComboboxItemPropsContext] = createContext<UseComboboxItemPropsContext>({
  name: 'ComboboxItemPropsContext',
  hookName: 'useComboboxItemPropsContext',
  providerName: '<ComboboxItemPropsProvider />',
})
