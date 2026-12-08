import type { DrawerStackApi } from '../../common/zag/drawer/index.ts'
import type { PropTypes } from '@spark/shared/svelte/zag/index.ts'
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseDrawerStackContext extends Accessor<DrawerStackApi<PropTypes>> {}

export const [DrawerStackProvider, useDrawerStackContext] = createContext<UseDrawerStackContext>({
  name: 'DrawerStackContext',
  hookName: 'useDrawerStackContext',
  providerName: '<DrawerStackProvider />',
})
