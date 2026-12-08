'use client'

import type { ReactNode } from 'react'
import { type UseTagsInputContext } from "./use-tags-input-context.ts";
import { useTagsInputContext } from "./use-tags-input-context.ts";

export interface TagsInputContextProps {
  children: (context: UseTagsInputContext) => ReactNode
}

export const TagsInputContext = (props: TagsInputContextProps) => props.children(useTagsInputContext())
