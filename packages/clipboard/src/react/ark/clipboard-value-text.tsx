'use client'

import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useClipboardContext } from "./use-clipboard-context.ts";

export interface ClipboardValueTextBaseProps extends PolymorphicProps {}
export interface ClipboardValueTextProps extends HTMLProps<'span'>, ClipboardValueTextBaseProps {}

export const ClipboardValueText = forwardRef<HTMLDivElement, ClipboardValueTextProps>((props, ref) => {
  const clipboard = useClipboardContext()
  return (
    <ark.span {...props} ref={ref}>
      {props.children || clipboard.value}
    </ark.span>
  )
})

ClipboardValueText.displayName = 'ClipboardValueText'
