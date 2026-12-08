import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";

export interface TocListBaseProps extends PolymorphicProps {}
export interface TocListProps extends HTMLProps<'ul'>, TocListBaseProps {}

export const TocList = forwardRef<HTMLUListElement, TocListProps>((props, ref) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getListProps(), props)

  return <ark.ul {...mergedProps} ref={ref} />
})

TocList.displayName = 'TocList'
