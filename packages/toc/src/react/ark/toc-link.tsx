import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";
import { useTocItemPropsContext } from "./use-toc-item-props-context.ts";

export interface TocLinkBaseProps extends PolymorphicProps {}
export interface TocLinkProps extends HTMLProps<'a'>, TocLinkBaseProps {}

export const TocLink = forwardRef<HTMLAnchorElement, TocLinkProps>((props, ref) => {
  const toc = useTocContext()
  const itemProps = useTocItemPropsContext()
  const mergedProps = mergeProps(toc.getLinkProps(itemProps), props)

  return <ark.a {...mergedProps} ref={ref} />
})

TocLink.displayName = 'TocLink'
