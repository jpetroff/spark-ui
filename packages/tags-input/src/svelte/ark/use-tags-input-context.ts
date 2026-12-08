import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseTagsInputReturn } from "./use-tags-input.svelte.ts";

export interface UseTagsInputContext extends UseTagsInputReturn {}

export const [TagsInputProvider, useTagsInputContext] = createContext<UseTagsInputContext>({
  name: 'TagsInputContext',
})
