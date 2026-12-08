'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseAccordionReturn } from "./use-accordion.ts";

export interface UseAccordionContext extends UseAccordionReturn {}

export const [AccordionProvider, useAccordionContext] = createContext<UseAccordionContext>({
  name: 'AccordionContext',
  hookName: 'useAccordionContext',
  providerName: '<AccordionProvider />',
})
