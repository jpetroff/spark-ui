'use client'

import type { ReactNode } from 'react'
import { type UseDateInputContext } from "./use-date-input-context.ts";
import { useDateInputContext } from "./use-date-input-context.ts";

export interface DateInputContextProps {
  children: (context: UseDateInputContext) => ReactNode
}

export const DateInputContext = (props: DateInputContextProps) => props.children(useDateInputContext())
