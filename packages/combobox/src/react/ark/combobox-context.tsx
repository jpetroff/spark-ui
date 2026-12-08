'use client'

import type { ReactNode } from 'react'
import type { CollectionItem } from "@spark/collection/react/ark/list-collection.ts";
import { type UseComboboxContext } from "./use-combobox-context.ts";
import { useComboboxContext } from "./use-combobox-context.ts";

export interface ComboboxContextProps<T extends CollectionItem> {
  children: (context: UseComboboxContext<T>) => ReactNode
}

export const ComboboxContext = <T extends CollectionItem>(props: ComboboxContextProps<T>) =>
  props.children(useComboboxContext())
