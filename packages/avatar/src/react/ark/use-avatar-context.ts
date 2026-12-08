'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseAvatarReturn } from "./use-avatar.ts";

export interface UseAvatarContext extends UseAvatarReturn {}

export const [AvatarProvider, useAvatarContext] = createContext<UseAvatarContext>({
  name: 'AvatarContext',
  hookName: 'useAvatarContext',
  providerName: '<AvatarProvider />',
})
