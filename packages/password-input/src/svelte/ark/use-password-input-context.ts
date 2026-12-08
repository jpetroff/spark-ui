import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UsePasswordInputReturn } from "./use-password-input.svelte.ts";

export interface UsePasswordInputContext extends UsePasswordInputReturn {}
export const [PasswordInputProvider, usePasswordInputContext] = createContext<UsePasswordInputContext>({
  name: 'PasswordInputContext',
})
