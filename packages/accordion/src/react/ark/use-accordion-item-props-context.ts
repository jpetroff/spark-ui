'use client'

import type { ItemProps } from '../../common/zag/accordion/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseAccordionItemPropsContext extends ItemProps {}

export const [AccordionItemPropsProvider, useAccordionItemPropsContext] = createContext<ItemProps>({
  name: 'AccordionItemPropsContext',
  hookName: 'useAccordionItemPropsContext',
  providerName: '<AccordionItemPropsProvider />',
})
