import { createStore } from "@spark/shared/common/zag/utils/index.ts";

export const store = createStore<{ id: string | null; prevId: string | null; instant: boolean }>({
  id: null,
  prevId: null,
  instant: false,
})
