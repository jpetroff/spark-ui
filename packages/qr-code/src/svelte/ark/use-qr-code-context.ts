import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseQrCodeReturn } from "./use-qr-code.svelte.ts";

export interface UseQrCodeContext extends UseQrCodeReturn {}
export const [QrCodeProvider, useQrCodeContext] = createContext<UseQrCodeContext>({
  name: 'QrCodeContext',
})
