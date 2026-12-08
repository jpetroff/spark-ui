'use client'

import type { ReactNode } from 'react'
import { type UseStepsItemContext } from "./use-steps-item-context.ts";
import { useStepsItemContext } from "./use-steps-item-context.ts";

export interface StepsItemContextProps {
  children: (context: UseStepsItemContext) => ReactNode
}

export const StepsItemContext = (props: StepsItemContextProps) => {
  return props.children(useStepsItemContext())
}

StepsItemContext.displayName = 'StepsItemContext'
