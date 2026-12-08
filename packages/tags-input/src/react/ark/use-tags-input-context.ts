'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseTagsInputReturn } from "./use-tags-input.ts";

export interface UseTagsInputContext extends UseTagsInputReturn {}

export const [TagsInputProvider, useTagsInputContext] = createContext<UseTagsInputContext>({
  name: 'TagsInputContext',
  hookName: 'useTagsInputContext',
  providerName: '<TagsInputProvider />',
})
