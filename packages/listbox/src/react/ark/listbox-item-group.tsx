'use client'

import type { ItemGroupProps } from '../../common/zag/listbox/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef, useId } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useListboxContext } from "./use-listbox-context.ts";
import { ListboxItemGroupPropsProvider } from "./use-listbox-item-group-props.ts";

export interface ListboxItemGroupBaseProps extends PolymorphicProps {}
export interface ListboxItemGroupProps extends HTMLProps<'div'>, ListboxItemGroupBaseProps {}

const splitItemGroupProps = createSplitProps<Partial<ItemGroupProps>>()

export const ListboxItemGroup = forwardRef<HTMLDivElement, ListboxItemGroupProps>((props, ref) => {
  const id = useId()
  const [_itemGroupProps, localProps] = splitItemGroupProps(props, ['id'])
  const itemGroupProps = { id, ..._itemGroupProps }

  const listbox = useListboxContext()
  const mergedProps = mergeProps(listbox.getItemGroupProps(itemGroupProps), localProps)

  return (
    <ListboxItemGroupPropsProvider value={itemGroupProps}>
      <ark.div {...mergedProps} ref={ref} />
    </ListboxItemGroupPropsProvider>
  )
})

ListboxItemGroup.displayName = 'ListboxItemGroup'
