'use client'

import type { ReactNode } from 'react'
import { type UsePinInputContext } from "./use-pin-input-context.ts";
import { usePinInputContext } from "./use-pin-input-context.ts";

export interface PinInputContextProps {
  children: (context: UsePinInputContext) => ReactNode
}

export const PinInputContext = (props: PinInputContextProps) => props.children(usePinInputContext())
