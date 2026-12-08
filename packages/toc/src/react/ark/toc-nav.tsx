import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";

export interface TocNavBaseProps extends PolymorphicProps {
  placement?: 'left' | 'right'
}
export interface TocNavProps extends HTMLProps<'nav'>, TocNavBaseProps {}

export const TocNav = forwardRef<HTMLElement, TocNavProps>((props, ref) => {
  const { placement, ...rest } = props
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getNavProps(), rest)

  return <ark.nav {...mergedProps} data-placement={placement} ref={ref} />
})

TocNav.displayName = 'TocNav'
