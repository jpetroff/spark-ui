'use client'

import type { ReactNode } from 'react'
import type { CollectionItem } from "@spark/collection/react/ark/list-collection.ts";
import { type UseListboxContext } from "./use-listbox-context.ts";
import { useListboxContext } from "./use-listbox-context.ts";

export interface ListboxContextProps<T extends CollectionItem> {
  children: (context: UseListboxContext<T>) => ReactNode
}

export const ListboxContext = <T extends CollectionItem>(props: ListboxContextProps<T>) =>
  props.children(useListboxContext())
