'use client'

import type { ItemProps } from '../../common/zag/pagination/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { type Ref, forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import type { PaginationAnchorProps } from "./use-pagination.ts";
import { usePaginationContext } from "./use-pagination-context.ts";

export interface PaginationItemBaseProps extends ItemProps, PolymorphicProps {}
export interface PaginationItemProps extends Assign<
  HTMLProps<'button'> & PaginationAnchorProps,
  PaginationItemBaseProps
> {}

const splitItemProps = createSplitProps<ItemProps>()

export const PaginationItem = forwardRef<HTMLButtonElement | HTMLAnchorElement, PaginationItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['value', 'type'])
  const pagination = usePaginationContext()
  const mergedProps = mergeProps(pagination.getItemProps(itemProps), localProps)

  if (pagination.type === 'link') return <ark.a {...mergedProps} ref={ref as Ref<HTMLAnchorElement>} />

  return <ark.button {...mergedProps} ref={ref as Ref<HTMLButtonElement>} />
})

PaginationItem.displayName = 'PaginationItem'
