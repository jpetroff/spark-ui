'use client'

import type { EdgeProps } from '../../common/zag/marquee/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useMarqueeContext } from "./use-marquee-context.ts";

export interface MarqueeEdgeBaseProps extends EdgeProps, PolymorphicProps {}
export interface MarqueeEdgeProps extends HTMLProps<'div'>, MarqueeEdgeBaseProps {}

const splitEdgeProps = createSplitProps<EdgeProps>()

export const MarqueeEdge = forwardRef<HTMLDivElement, MarqueeEdgeProps>((props, ref) => {
  const [edgeProps, localProps] = splitEdgeProps(props, ['side'])
  const marquee = useMarqueeContext()
  const mergedProps = mergeProps(marquee.getEdgeProps(edgeProps), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

MarqueeEdge.displayName = 'MarqueeEdge'
