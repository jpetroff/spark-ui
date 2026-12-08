'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useTagsInputContext } from "./use-tags-input-context.ts";
import { useTagsInputItemPropsContext } from "./use-tags-input-item-props-context.ts";

export interface TagsInputItemTextBaseProps extends PolymorphicProps {}
export interface TagsInputItemTextProps extends HTMLProps<'span'>, TagsInputItemTextBaseProps {}

export const TagsInputItemText = forwardRef<HTMLSpanElement, TagsInputItemTextProps>((props, ref) => {
  const tagsInput = useTagsInputContext()
  const itemProps = useTagsInputItemPropsContext()
  const mergedProps = mergeProps(tagsInput.getItemTextProps(itemProps), props)

  return <ark.span {...mergedProps} ref={ref} />
})

TagsInputItemText.displayName = 'TagsInputItemText'
