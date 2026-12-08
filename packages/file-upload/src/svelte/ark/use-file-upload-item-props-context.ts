import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemProps } from '../../common/zag/file-upload/index.ts'

export interface UseFileUploadItemPropsContext extends Accessor<ItemProps> {}
export const [FileUploadItemPropsProvider, useFileUploadItemPropsContext] =
  createContext<UseFileUploadItemPropsContext>({
    name: 'FileUploadItemPropsContext',
  })
