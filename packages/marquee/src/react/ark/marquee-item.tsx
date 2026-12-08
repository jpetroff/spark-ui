'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useMarqueeContext } from "./use-marquee-context.ts";

export interface MarqueeItemBaseProps extends PolymorphicProps {}
export interface MarqueeItemProps extends HTMLProps<'div'>, MarqueeItemBaseProps {}

export const MarqueeItem = forwardRef<HTMLDivElement, MarqueeItemProps>((props, ref) => {
  const marquee = useMarqueeContext()
  const mergedProps = mergeProps(marquee.getItemProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

MarqueeItem.displayName = 'MarqueeItem'
