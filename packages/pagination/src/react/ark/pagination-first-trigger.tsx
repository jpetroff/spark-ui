'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { type Ref, forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import type { PaginationAnchorProps } from "./use-pagination.ts";
import { usePaginationContext } from "./use-pagination-context.ts";

export interface PaginationFirstTriggerBaseProps extends PolymorphicProps {}
export interface PaginationFirstTriggerProps
  extends HTMLProps<'button'>, PaginationAnchorProps, PaginationFirstTriggerBaseProps {}

export const PaginationFirstTrigger = forwardRef<HTMLButtonElement | HTMLAnchorElement, PaginationFirstTriggerProps>(
  (props, ref) => {
    const pagination = usePaginationContext()
    const mergedProps = mergeProps(pagination.getFirstTriggerProps(), props)

    if (pagination.type === 'link') return <ark.a {...mergedProps} ref={ref as Ref<HTMLAnchorElement>} />

    return <ark.button {...mergedProps} ref={ref as Ref<HTMLButtonElement>} />
  },
)

PaginationFirstTrigger.displayName = 'PaginationFirstTrigger'
