'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef, useEffect, useState } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFileUploadContext } from "./use-file-upload-context.ts";
import { useFileUploadItemPropsContext } from "./use-file-upload-item-props-context.ts";

export interface FileUploadItemPreviewImageBaseProps extends PolymorphicProps {}
export interface FileUploadItemPreviewImageProps extends HTMLProps<'img'>, FileUploadItemPreviewImageBaseProps {}

export const FileUploadItemPreviewImage = forwardRef<HTMLImageElement, FileUploadItemPreviewImageProps>(
  (props, ref) => {
    const [url, setUrl] = useState<string>('')
    const fileUpload = useFileUploadContext()
    const itemProps = useFileUploadItemPropsContext()
    const mergedProps = mergeProps(fileUpload.getItemPreviewImageProps({ ...itemProps, url }), props)

    // biome-ignore lint/correctness/useExhaustiveDependencies: recreate the url only when the file changes
    useEffect(() => {
      return fileUpload.createFileUrl(itemProps.file, (url) => setUrl(url))
    }, [itemProps.file])

    if (!url) return null

    return <ark.img {...mergedProps} ref={ref} />
  },
)

FileUploadItemPreviewImage.displayName = 'FileUploadItemPreviewImage'
