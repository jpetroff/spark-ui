import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseClipboardReturn } from "./use-clipboard.svelte.ts";

export interface UseClipboardContext extends UseClipboardReturn {}

export const [ClipboardProvider, useClipboardContext] = createContext<UseClipboardContext>({
  name: 'ClipboardContext',
})
