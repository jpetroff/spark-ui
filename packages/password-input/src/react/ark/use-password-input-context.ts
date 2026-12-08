'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UsePasswordInputReturn } from "./use-password-input.ts";

export interface UsePasswordInputContext extends UsePasswordInputReturn {}

export const [PasswordInputProvider, usePasswordInputContext] = createContext<UsePasswordInputContext>({
  name: 'PasswordInputContext',
  hookName: 'usePasswordInputContext',
  providerName: '<PasswordInputProvider />',
})
