'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseQrCodeReturn } from "./use-qr-code.ts";

export interface UseQrCodeContext extends UseQrCodeReturn {}

export const [QrCodeProvider, useQrCodeContext] = createContext<UseQrCodeContext>({
  name: 'QrCodeContext',
  hookName: 'useQrCodeContext',
  providerName: '<QrCodeProvider />',
})
