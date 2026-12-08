import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ItemProps } from '../../common/zag/toc/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTocContext } from "./use-toc-context.ts";
import { TocItemPropsProvider } from "./use-toc-item-props-context.ts";

export interface TocItemBaseProps extends ItemProps, PolymorphicProps {}
export interface TocItemProps extends HTMLProps<'li'>, TocItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const TocItem = forwardRef<HTMLLIElement, TocItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['item'])
  const toc = useTocContext()
  const mergedProps = mergeProps(toc.getItemProps(itemProps), localProps)

  return (
    <TocItemPropsProvider value={itemProps}>
      <ark.li {...mergedProps} ref={ref} />
    </TocItemPropsProvider>
  )
})

TocItem.displayName = 'TocItem'
