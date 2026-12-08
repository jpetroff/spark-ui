'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { CollectionItem } from "@spark/collection/react/ark/list-collection.ts";
import type { UseListboxReturn } from "./use-listbox.ts";

export interface UseListboxContext<T extends CollectionItem> extends UseListboxReturn<T> {}

export const [ListboxProvider, useListboxContext] = createContext<UseListboxContext<CollectionItem>>({
  name: 'ListboxContext',
  hookName: 'useListboxContext',
  providerName: '<ListboxProvider />',
})
