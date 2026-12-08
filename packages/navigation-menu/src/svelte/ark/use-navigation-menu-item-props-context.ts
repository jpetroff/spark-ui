import type { ItemProps } from '../../common/zag/navigation-menu/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";

export const [NavigationMenuItemPropsProvider, useNavigationMenuItemPropsContext] = createContext<Accessor<ItemProps>>({
  name: 'NavigationMenuItemPropsContext',
  strict: false,
})
