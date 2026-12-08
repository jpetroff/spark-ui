'use client'

import type { ReactNode } from 'react'
import { type UseQrCodeContext } from "./use-qr-code-context.ts";
import { useQrCodeContext } from "./use-qr-code-context.ts";

export interface QrCodeContextProps {
  children: (context: UseQrCodeContext) => ReactNode
}

export const QrCodeContext = (props: QrCodeContextProps) => props.children(useQrCodeContext())
