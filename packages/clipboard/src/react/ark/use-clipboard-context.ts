'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseClipboardReturn } from "./use-clipboard.ts";

export interface UseClipboardContext extends UseClipboardReturn {}

export const [ClipboardProvider, useClipboardContext] = createContext<UseClipboardContext>({
  name: 'ClipboardContext',
  hookName: 'useClipboardContext',
  providerName: '<ClipboardProvider />',
})
