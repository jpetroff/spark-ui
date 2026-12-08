import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseNavigationMenuReturn } from "./use-navigation-menu.svelte.ts";

export interface UseNavigationMenuContext extends UseNavigationMenuReturn {}
export const [NavigationMenuProvider, useNavigationMenuContext] = createContext<UseNavigationMenuContext>({
  name: 'NavigationMenuContext',
})
