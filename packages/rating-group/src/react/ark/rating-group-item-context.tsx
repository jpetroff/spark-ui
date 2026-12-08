'use client'

import type { ReactNode } from 'react'
import { type UseRatingGroupItemContext } from "./use-rating-group-item-context.ts";
import { useRatingGroupItemContext } from "./use-rating-group-item-context.ts";

export interface RatingGroupItemContextProps {
  children: (context: UseRatingGroupItemContext) => ReactNode
}

export const RatingGroupItemContext = (props: RatingGroupItemContextProps) =>
  props.children(useRatingGroupItemContext())
