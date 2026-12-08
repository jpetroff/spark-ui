import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseTimerReturn } from "./use-timer.svelte.ts";

export interface UseTimerContext extends UseTimerReturn {}

export const [TimerProvider, useTimerContext] = createContext<UseTimerContext>({
  name: 'TimerContext',
})
