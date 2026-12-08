import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseEditableReturn } from "./use-editable.svelte.ts";

export interface UseEditableContext extends UseEditableReturn {}

export const [EditableProvider, useEditableContext] = createContext<UseEditableContext>({
  name: 'EditableContext',
})
