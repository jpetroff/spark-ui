import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type * as dateInput from '../../common/zag/date-input/index.ts'
import type { PropTypes } from '@spark/shared/svelte/zag/index.ts'
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";

export interface UseDateInputContext extends Accessor<dateInput.Api<PropTypes>> {}

export const [DateInputProvider, useDateInputContext] = createContext<UseDateInputContext>({
  name: 'DateInputContext',
  hookName: 'useDateInputContext',
  providerName: '<DateInputProvider />',
})
