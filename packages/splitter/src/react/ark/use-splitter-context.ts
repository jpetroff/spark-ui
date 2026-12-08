'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseSplitterReturn } from "./use-splitter.ts";

export interface UseSplitterContext extends UseSplitterReturn {}

export const [SplitterProvider, useSplitterContext] = createContext<UseSplitterContext>({
  name: 'SplitterContext',
  hookName: 'useSplitterContext',
  providerName: '<SplitterProvider />',
})
