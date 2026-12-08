'use client'

import type { ItemState } from '../../common/zag/accordion/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseAccordionItemContext extends ItemState {}

export const [AccordionItemProvider, useAccordionItemContext] = createContext<UseAccordionItemContext>({
  name: 'AccordionItemContext',
  hookName: 'useAccordionItemContext',
  providerName: '<AccordionItemProvider />',
})
