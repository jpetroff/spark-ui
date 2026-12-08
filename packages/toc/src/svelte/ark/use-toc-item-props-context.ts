import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemProps } from '../../common/zag/toc/index.ts'

export const [TocItemPropsProvider, useTocItemPropsContext] = createContext<() => ItemProps>({
  name: 'TocItemPropsContext',
  hookName: 'useTocItemPropsContext',
  providerName: '<TocItemPropsProvider />',
})
