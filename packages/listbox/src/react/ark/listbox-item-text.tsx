'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useListboxContext } from "./use-listbox-context.ts";
import { useListboxItemPropsContext } from "./use-listbox-item-props-context.ts";

export interface ListboxItemTextBaseProps extends PolymorphicProps {}
export interface ListboxItemTextProps extends HTMLProps<'span'>, ListboxItemTextBaseProps {}

export const ListboxItemText = forwardRef<HTMLSpanElement, ListboxItemTextProps>((props, ref) => {
  const listbox = useListboxContext()
  const itemProps = useListboxItemPropsContext()
  const mergedProps = mergeProps(listbox.getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} ref={ref} />
})

ListboxItemText.displayName = 'ListboxItemText'
