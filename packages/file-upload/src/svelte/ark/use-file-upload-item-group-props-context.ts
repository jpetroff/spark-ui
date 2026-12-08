import type { ItemGroupProps } from '../../common/zag/file-upload/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";

export interface UseFileUploadItemGroupPropsContext extends Accessor<ItemGroupProps> {}

export const [FileUploadItemGroupPropsProvider, useFileUploadItemGroupPropsContext] =
  createContext<UseFileUploadItemGroupPropsContext>({
    name: 'FileUploadItemGroupPropsContext',
    hookName: 'useFileUploadItemGroupPropsContext',
    providerName: '<FileUploadItemGroupPropsProvider />',
  })
