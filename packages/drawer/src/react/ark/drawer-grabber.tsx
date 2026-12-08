'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useDrawerContext } from "./use-drawer-context.ts";

export interface DrawerGrabberBaseProps extends PolymorphicProps {}
export interface DrawerGrabberProps extends HTMLProps<'div'>, DrawerGrabberBaseProps {}

export const DrawerGrabber = forwardRef<HTMLDivElement, DrawerGrabberProps>((props, ref) => {
  const drawer = useDrawerContext()
  const mergedProps = mergeProps(drawer.getGrabberProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

DrawerGrabber.displayName = 'DrawerGrabber'
