'use client'

import type { ReactNode } from 'react'
import { type UseTagsInputItemContext } from "./use-tags-input-item-context.ts";
import { useTagsInputItemContext } from "./use-tags-input-item-context.ts";

export interface TagsInputItemContextProps {
  children: (context: UseTagsInputItemContext) => ReactNode
}

export const TagsInputItemContext = (props: TagsInputItemContextProps) => props.children(useTagsInputItemContext())
