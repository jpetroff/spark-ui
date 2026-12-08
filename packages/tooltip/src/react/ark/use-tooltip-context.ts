'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseTooltipReturn } from "./use-tooltip.ts";

export interface UseTooltipContext extends UseTooltipReturn {}

export const [TooltipProvider, useTooltipContext] = createContext<UseTooltipContext>({
  name: 'TooltipContext',
  hookName: 'useTooltipContext',
  providerName: '<TooltipProvider />',
})
