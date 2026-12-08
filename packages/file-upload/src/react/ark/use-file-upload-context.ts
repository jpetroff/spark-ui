'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseFileUploadReturn } from "./use-file-upload.ts";

export interface UseFileUploadContext extends UseFileUploadReturn {}

export const [FileUploadProvider, useFileUploadContext] = createContext<UseFileUploadContext>({
  name: 'FileUploadContext',
  hookName: 'useFileUploadContext',
  providerName: '<FileUploadProvider />',
})
