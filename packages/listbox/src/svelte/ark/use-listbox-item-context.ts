import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type * as listbox from '../../common/zag/listbox/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseListboxItemContext extends Accessor<listbox.ItemState> {}

export const [ListboxItemProvider, useListboxItemContext] = createContext<UseListboxItemContext>({
  name: 'ListboxItemContext',
  hookName: 'useListboxItemContext',
  providerName: '<ListboxItemProvider />',
})
