'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseTimerReturn } from "./use-timer.ts";

export interface UseTimerContext extends UseTimerReturn {}

export const [TimerProvider, useTimerContext] = createContext<UseTimerContext>({
  name: 'TimerContext',
  hookName: 'useTimerContext',
  providerName: '<TimerProvider />',
})
