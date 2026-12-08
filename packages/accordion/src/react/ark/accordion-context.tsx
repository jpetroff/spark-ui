'use client'

import type { ReactNode } from 'react'
import { type UseAccordionContext } from "./use-accordion-context.ts";
import { useAccordionContext } from "./use-accordion-context.ts";

export interface AccordionContextProps {
  children: (context: UseAccordionContext) => ReactNode
}

export const AccordionContext = (props: AccordionContextProps) => props.children(useAccordionContext())
