import type { ItemProps } from '../../common/zag/toc/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseTocItemPropsContext extends ItemProps {}

export const [TocItemPropsProvider, useTocItemPropsContext] = createContext<UseTocItemPropsContext>({
  name: 'TocItemPropsContext',
  hookName: 'useTocItemPropsContext',
  providerName: '<TocItemPropsProvider />',
})
