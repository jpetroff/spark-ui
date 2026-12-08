'use client'

import type { ReactNode } from 'react'
import { type UseComboboxItemContext } from "./use-combobox-item-context.ts";
import { useComboboxItemContext } from "./use-combobox-item-context.ts";

export interface ComboboxItemContextProps {
  children: (context: UseComboboxItemContext) => ReactNode
}

export const ComboboxItemContext = (props: ComboboxItemContextProps) => props.children(useComboboxItemContext())
