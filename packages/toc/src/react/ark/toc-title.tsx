import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";

export interface TocTitleBaseProps extends PolymorphicProps {}
export interface TocTitleProps extends HTMLProps<'h2'>, TocTitleBaseProps {}

export const TocTitle = forwardRef<HTMLHeadingElement, TocTitleProps>((props, ref) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getTitleProps(), props)

  return <ark.h2 {...mergedProps} ref={ref} />
})

TocTitle.displayName = 'TocTitle'
