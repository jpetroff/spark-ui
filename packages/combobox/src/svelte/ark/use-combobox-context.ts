import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { CollectionItem } from "@spark/collection/svelte/ark/list-collection.ts";
import type { UseComboboxReturn } from "./use-combobox.svelte.ts";

export interface UseComboboxContext<T extends CollectionItem> extends UseComboboxReturn<T> {}

export const [ComboboxProvider, useComboboxContext] = createContext<UseComboboxContext<CollectionItem>>({
  name: 'ComboboxContext',
  hookName: 'useComboboxContext',
  providerName: '<ComboboxProvider />',
})
