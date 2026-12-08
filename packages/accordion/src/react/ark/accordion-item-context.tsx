'use client'

import type { ReactNode } from 'react'
import { type UseAccordionItemContext } from "./use-accordion-item-context.ts";
import { useAccordionItemContext } from "./use-accordion-item-context.ts";

export interface AccordionItemContextProps {
  children: (context: UseAccordionItemContext) => ReactNode
}

export const AccordionItemContext = (props: AccordionItemContextProps) => props.children(useAccordionItemContext())
