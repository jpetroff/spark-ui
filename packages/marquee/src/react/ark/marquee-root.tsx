'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { type UseMarqueeProps } from "./use-marquee.ts";
import { useMarquee } from "./use-marquee.ts";
import { MarqueeProvider } from "./use-marquee-context.ts";

export interface MarqueeRootBaseProps extends UseMarqueeProps, PolymorphicProps {}
export interface MarqueeRootProps extends HTMLProps<'div'>, MarqueeRootBaseProps {}

const splitRootProps = createSplitProps<UseMarqueeProps>()

export const MarqueeRoot = forwardRef<HTMLDivElement, MarqueeRootProps>((props, ref) => {
  const [useMarqueeProps, localProps] = splitRootProps(props, [
    'autoFill',
    'defaultPaused',
    'delay',
    'id',
    'ids',
    'loopCount',
    'onComplete',
    'onLoopComplete',
    'onPauseChange',
    'paused',
    'pauseOnInteraction',
    'reverse',
    'side',
    'spacing',
    'speed',
    'translations',
  ])
  const marqueeApi = useMarquee(useMarqueeProps)
  const mergedProps = mergeProps(marqueeApi.getRootProps(), localProps)

  return (
    <MarqueeProvider value={marqueeApi}>
      <ark.div {...mergedProps} ref={ref} />
    </MarqueeProvider>
  )
})

MarqueeRoot.displayName = 'MarqueeRoot'
