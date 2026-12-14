'use client'

import * as listbox from '../../common/zag/listbox/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";
import type { CollectionItem } from "@spark/collection/react/ark/list-collection.ts";
import type { ListCollection } from "@spark/collection/react/ark/list-collection.ts";

export interface UseListboxProps<T extends CollectionItem> extends Optional<
  Omit<listbox.Props<T>, 'dir' | 'getRootNode' | 'collection'>,
  'id'
> {
  /**
   * The collection of items
   */
  collection: ListCollection<T>
}

export interface UseListboxReturn<T extends CollectionItem> extends listbox.Api<PropTypes, T> {}

export const useListbox = <T extends CollectionItem>(props: UseListboxProps<T>): UseListboxReturn<T> => {
  const id = useId()
  const { dir } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()

  const field = useFieldContext()
  const machineProps: listbox.Props<T> = {
    id,
    dir,
    getRootNode,
    // spark: field binding. A surrounding Field names this control and shares its state.
    ...(field && {
      ids: { label: field.ids.label },
      disabled: field.disabled,
    }),
    ...props,
  }

  const service = useMachine(listbox.machine, machineProps)
  return listbox.connect(service, normalizeProps)
}
