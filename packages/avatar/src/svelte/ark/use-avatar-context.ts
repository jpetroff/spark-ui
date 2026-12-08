import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseAvatarReturn } from "./use-avatar.svelte.ts";

export interface UseAvatarContext extends UseAvatarReturn {}
export const [AvatarProvider, useAvatarContext] = createContext<UseAvatarContext>({
  name: 'AvatarContext',
})
