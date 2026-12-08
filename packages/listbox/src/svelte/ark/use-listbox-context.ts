import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type * as listbox from '../../common/zag/listbox/index.ts'
import type { PropTypes } from '@spark/shared/svelte/zag/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { CollectionItem } from "@spark/collection/svelte/ark/list-collection.ts";

export interface UseListboxContext<T extends CollectionItem> extends Accessor<listbox.Api<PropTypes, T>> {}

export const [ListboxProvider, useListboxContext] = createContext<UseListboxContext<CollectionItem>>({
  name: 'ListboxContext',
  hookName: 'useListboxContext',
  providerName: '<ListboxProvider />',
})
