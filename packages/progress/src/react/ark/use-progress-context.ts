'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseProgressReturn } from "./use-progress.ts";

export interface UseProgressContext extends UseProgressReturn {}

export const [ProgressProvider, useProgressContext] = createContext<UseProgressContext>({
  name: 'ProgressContext',
  hookName: 'useProgressContext',
  providerName: '<ProgressProvider />',
})
