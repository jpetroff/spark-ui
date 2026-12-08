'use client'

import type { ItemProps } from '../../common/zag/listbox/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useListboxContext } from "./use-listbox-context.ts";
import { ListboxItemProvider } from "./use-listbox-item-context.ts";
import { ListboxItemPropsProvider } from "./use-listbox-item-props-context.ts";

export interface ListboxItemBaseProps extends ItemProps, PolymorphicProps {}
export interface ListboxItemProps extends HTMLProps<'div'>, ListboxItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const ListboxItem = forwardRef<HTMLDivElement, ListboxItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['item', 'highlightOnHover'])
  const listbox = useListboxContext()
  const mergedProps = mergeProps(listbox.getItemProps(itemProps), localProps)
  const itemState = listbox.getItemState(itemProps)

  return (
    <ListboxItemPropsProvider value={itemProps}>
      <ListboxItemProvider value={itemState}>
        <ark.div {...mergedProps} ref={ref} />
      </ListboxItemProvider>
    </ListboxItemPropsProvider>
  )
})

ListboxItem.displayName = 'ListboxItem'
