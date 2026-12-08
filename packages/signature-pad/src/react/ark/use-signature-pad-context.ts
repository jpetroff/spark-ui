'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseSignaturePadReturn } from "./use-signature-pad.ts";

export interface UseSignaturePadContext extends UseSignaturePadReturn {}

export const [SignaturePadProvider, useSignaturePadContext] = createContext<UseSignaturePadContext>({
  name: 'SignaturePadContext',
  hookName: 'useSignaturePadContext',
  providerName: '<SignaturePadProvider />',
})
