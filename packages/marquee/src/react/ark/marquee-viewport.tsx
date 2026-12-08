'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useMarqueeContext } from "./use-marquee-context.ts";

export interface MarqueeViewportBaseProps extends PolymorphicProps {}
export interface MarqueeViewportProps extends HTMLProps<'div'>, MarqueeViewportBaseProps {}

export const MarqueeViewport = forwardRef<HTMLDivElement, MarqueeViewportProps>((props, ref) => {
  const marquee = useMarqueeContext()
  const mergedProps = mergeProps(marquee.getViewportProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

MarqueeViewport.displayName = 'MarqueeViewport'
