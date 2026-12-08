import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ItemProps } from '../../common/zag/tags-input/index.ts'

export interface UseTagsInputItemPropsContext extends Accessor<ItemProps> {}

export const [TagsInputItemPropsProvider, useTagsInputItemPropsContext] = createContext<UseTagsInputItemPropsContext>({
  name: 'TagsInputItemPropsContext',
})
