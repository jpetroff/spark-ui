'use client'

import type { DownloadTriggerProps } from '../../common/zag/qr-code/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useQrCodeContext } from "./use-qr-code-context.ts";

export interface QrCodeDownloadTriggerBaseProps extends DownloadTriggerProps, PolymorphicProps {}
export interface QrCodeDownloadTriggerProps extends HTMLProps<'button'>, QrCodeDownloadTriggerBaseProps {}

const splitDownloadTriggerProps = createSplitProps<DownloadTriggerProps>()

export const QrCodeDownloadTrigger = forwardRef<HTMLButtonElement, QrCodeDownloadTriggerProps>((props, ref) => {
  const [downloadTriggerProps, localProps] = splitDownloadTriggerProps(props, ['fileName', 'mimeType', 'quality'])
  const qrCode = useQrCodeContext()
  const mergedProps = mergeProps(qrCode.getDownloadTriggerProps(downloadTriggerProps), localProps)

  return <ark.button {...mergedProps} ref={ref} />
})

QrCodeDownloadTrigger.displayName = 'QrCodeDownloadTrigger'
