'use client'

import type { ItemState } from '../../common/zag/tags-input/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export interface UseTagsInputItemContext extends ItemState {}

export const [TagsInputItemProvider, useTagsInputItemContext] = createContext<UseTagsInputItemContext>({
  name: 'TagsInputItemContext',
  hookName: 'useTagsInputItemContext',
  providerName: '<TagsInputItemProvider />',
})
