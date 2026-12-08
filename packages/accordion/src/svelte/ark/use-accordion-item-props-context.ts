import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { ItemProps } from '../../common/zag/accordion/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseAccordionItemPropsContext extends Accessor<ItemProps> {}

export const [AccordionItemPropsProvider, useAccordionItemPropsContext] = createContext<UseAccordionItemPropsContext>({
  name: 'AccordionItemPropsContext',
  hookName: 'useAccordionItemPropsContext',
  providerName: '<AccordionItemPropsProvider />',
})
