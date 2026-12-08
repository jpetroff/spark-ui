'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { type ReactNode, forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useMarqueeContext } from "./use-marquee-context.ts";

export interface MarqueeContentBaseProps extends PolymorphicProps {
  children: ReactNode
}
export interface MarqueeContentProps extends Omit<HTMLProps<'div'>, 'children'>, MarqueeContentBaseProps {}

export const MarqueeContent = forwardRef<HTMLDivElement, MarqueeContentProps>((props, ref) => {
  const { children, ...localProps } = props
  const marquee = useMarqueeContext()

  return (
    <>
      {Array.from({ length: marquee.contentCount }).map((_, index) => {
        const mergedProps = mergeProps(marquee.getContentProps({ index }), localProps)
        return (
          <ark.div key={index} {...mergedProps} ref={index === 0 ? ref : undefined}>
            {children}
          </ark.div>
        )
      })}
    </>
  )
})

MarqueeContent.displayName = 'MarqueeContent'
