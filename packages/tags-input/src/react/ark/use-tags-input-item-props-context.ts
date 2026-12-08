'use client'

import type { ItemProps } from '../../common/zag/tags-input/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [TagsInputItemPropsProvider, useTagsInputItemPropsContext] = createContext<ItemProps>({
  name: 'TagsInputItemPropsContext',
  hookName: 'useTagsInputItemPropsContext',
  providerName: '<TagsInputItemPropsProvider />',
})
