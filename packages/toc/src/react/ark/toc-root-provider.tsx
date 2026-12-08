import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import type { UseTocReturn } from "./use-toc.ts";
import { TocProvider } from "./use-toc-context.ts";

interface RootProviderProps {
  value: UseTocReturn
}

export interface TocRootProviderBaseProps extends RootProviderProps, PolymorphicProps {}
export interface TocRootProviderProps extends Assign<HTMLProps<'div'>, TocRootProviderBaseProps> {}

const splitRootProviderProps = createSplitProps<RootProviderProps>()

export const TocRootProvider = forwardRef<HTMLDivElement, TocRootProviderProps>((props, ref) => {
  const [{ value: toc }, localProps] = splitRootProviderProps(props, ['value'])
  const mergedProps = mergeProps(toc.getRootProps(), localProps)

  return (
    <TocProvider value={toc}>
      <ark.div {...mergedProps} ref={ref} />
    </TocProvider>
  )
})

TocRootProvider.displayName = 'TocRootProvider'
