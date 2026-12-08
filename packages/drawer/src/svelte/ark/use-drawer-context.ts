import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseDrawerReturn } from "./use-drawer.svelte.ts";

export interface UseDrawerContext extends UseDrawerReturn {}
export const [DrawerProvider, useDrawerContext] = createContext<UseDrawerContext>({
  name: 'DrawerContext',
})
