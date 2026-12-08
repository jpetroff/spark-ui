'use client'

import type { ReactNode } from 'react'
import { type UseDrawerContext } from "./use-drawer-context.ts";
import { useDrawerContext } from "./use-drawer-context.ts";

export interface DrawerContextProps {
  children: (context: UseDrawerContext) => ReactNode
}

export const DrawerContext = (props: DrawerContextProps) => props.children(useDrawerContext())
