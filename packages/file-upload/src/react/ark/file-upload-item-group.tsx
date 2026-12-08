'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ItemGroupProps } from '../../common/zag/file-upload/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFileUploadContext } from "./use-file-upload-context.ts";
import { FileUploadItemGroupPropsProvider } from "./use-file-upload-item-group-props-context.ts";

export interface FileUploadItemGroupBaseProps extends PolymorphicProps, ItemGroupProps {}
export interface FileUploadItemGroupProps extends HTMLProps<'ul'>, FileUploadItemGroupBaseProps {}

const splitItemGroupProps = createSplitProps<ItemGroupProps>()

export const FileUploadItemGroup = forwardRef<HTMLUListElement, FileUploadItemGroupProps>((props, ref) => {
  const [itemGroupProps, localProps] = splitItemGroupProps(props, ['type'])
  const fileUpload = useFileUploadContext()
  const mergedProps = mergeProps(fileUpload.getItemGroupProps(itemGroupProps), localProps)

  return (
    <FileUploadItemGroupPropsProvider value={itemGroupProps}>
      <ark.ul {...mergedProps} ref={ref} />
    </FileUploadItemGroupPropsProvider>
  )
})

FileUploadItemGroup.displayName = 'FileUploadItemGroup'
