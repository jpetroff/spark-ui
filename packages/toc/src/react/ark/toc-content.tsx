import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";

export interface TocContentBaseProps extends PolymorphicProps {}
export interface TocContentProps extends HTMLProps<'article'>, TocContentBaseProps {}

export const TocContent = forwardRef<HTMLElement, TocContentProps>((props, ref) => {
  return <ark.article {...props} ref={ref} />
})

TocContent.displayName = 'TocContent'
