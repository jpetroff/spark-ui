'use client'

import type { ItemProps } from '../../common/zag/file-upload/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseFileUploadItemContext extends ItemProps {}

export const [FileUploadItemPropsProvider, useFileUploadItemPropsContext] = createContext<UseFileUploadItemContext>({
  name: 'FileUploadItemPropsContext',
  hookName: 'useFileUploadItemPropsContext',
  providerName: '<FileUploadItemPropsProvider />',
})
