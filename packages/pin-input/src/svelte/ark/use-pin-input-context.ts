import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UsePinInputReturn } from "./use-pin-input.svelte.ts";

export interface UsePinInputContext extends UsePinInputReturn {}
export const [PinInputProvider, usePinInputContext] = createContext<UsePinInputContext>({
  name: 'PinInputContext',
})
