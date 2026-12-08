'use client'

import type { ReactNode } from 'react'
import { type UseRatingGroupContext } from "./use-rating-group-context.ts";
import { useRatingGroupContext } from "./use-rating-group-context.ts";

export interface RatingGroupContextProps {
  children: (context: UseRatingGroupContext) => ReactNode
}

export const RatingGroupContext = (props: RatingGroupContextProps) => props.children(useRatingGroupContext())
