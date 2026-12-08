'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useDrawerStackContext } from "./use-drawer-stack-context.ts";

export interface DrawerIndentBackgroundBaseProps extends PolymorphicProps {}
export interface DrawerIndentBackgroundProps extends HTMLProps<'div'>, DrawerIndentBackgroundBaseProps {}

export const DrawerIndentBackground = forwardRef<HTMLDivElement, DrawerIndentBackgroundProps>((props, ref) => {
  const stackApi = useDrawerStackContext()
  const mergedProps = mergeProps(stackApi.getIndentBackgroundProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

DrawerIndentBackground.displayName = 'DrawerIndentBackground'
