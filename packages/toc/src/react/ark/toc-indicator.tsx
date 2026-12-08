import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";

export interface TocIndicatorBaseProps extends PolymorphicProps {}
export interface TocIndicatorProps extends HTMLProps<'div'>, TocIndicatorBaseProps {}

export const TocIndicator = forwardRef<HTMLDivElement, TocIndicatorProps>((props, ref) => {
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getIndicatorProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

TocIndicator.displayName = 'TocIndicator'
