'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { CollectionItem } from "@spark/collection/react/ark/list-collection.ts";
import type { UseComboboxReturn } from "./use-combobox.ts";

export interface UseComboboxContext<T extends CollectionItem> extends UseComboboxReturn<T> {}

export const [ComboboxProvider, useComboboxContext] = createContext<UseComboboxContext<any>>({
  name: 'ComboboxContext',
  hookName: 'useComboboxContext',
  providerName: '<ComboboxProvider />',
})
