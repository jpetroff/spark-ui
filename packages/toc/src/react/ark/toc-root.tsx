import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { type UseTocProps } from "./use-toc.ts";
import { useToc } from "./use-toc.ts";
import { TocProvider } from "./use-toc-context.ts";

export interface TocRootBaseProps extends UseTocProps, PolymorphicProps {}
export interface TocRootProps extends Assign<HTMLProps<'div'>, TocRootBaseProps> {}

const splitRootProps = createSplitProps<UseTocProps>()

export const TocRoot = forwardRef<HTMLDivElement, TocRootProps>((props, ref) => {
  const [useTocProps, localProps] = splitRootProps(props, [
    'activeIds',
    'autoScroll',
    'defaultActiveIds',
    'scrollEl',
    'id',
    'ids',
    'items',
    'multiple',
    'onActiveChange',
    'rootMargin',
    'scrollBehavior',
    'threshold',
  ])
  const toc = useToc(useTocProps)
  const mergedProps = mergeProps(toc.getRootProps(), localProps)

  return (
    <TocProvider value={toc}>
      <ark.div {...mergedProps} ref={ref} />
    </TocProvider>
  )
})

TocRoot.displayName = 'TocRoot'
