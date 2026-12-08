'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UsePinInputReturn } from "./use-pin-input.ts";

export interface UsePinInputContext extends UsePinInputReturn {}

export const [PinInputProvider, usePinInputContext] = createContext<UsePinInputContext>({
  name: 'PinInputContext',
  hookName: 'usePinInputContext',
  providerName: '<PinInputProvider />',
})
