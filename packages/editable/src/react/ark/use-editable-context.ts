'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { UseEditableReturn } from "./use-editable.ts";

export interface UseEditableContext extends UseEditableReturn {}

export const [EditableProvider, useEditableContext] = createContext<UseEditableContext>({
  name: 'EditableContext',
  hookName: 'useEditableContext',
  providerName: '<EditableProvider />',
})
