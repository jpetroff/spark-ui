'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useDrawerStackContext } from "./use-drawer-stack-context.ts";

export interface DrawerIndentBaseProps extends PolymorphicProps {}
export interface DrawerIndentProps extends HTMLProps<'div'>, DrawerIndentBaseProps {}

export const DrawerIndent = forwardRef<HTMLDivElement, DrawerIndentProps>((props, ref) => {
  const stackApi = useDrawerStackContext()
  const mergedProps = mergeProps(stackApi.getIndentProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

DrawerIndent.displayName = 'DrawerIndent'
