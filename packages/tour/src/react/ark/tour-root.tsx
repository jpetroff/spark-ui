'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ReactNode } from 'react'
import { RenderStrategyPropsProvider } from "@spark/shared/react/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/react/ark/utils/render-strategy.ts";
import { PresenceProvider } from "@spark/presence/react/ark/use-presence-context.ts";
import { type UsePresenceProps } from "@spark/presence/react/ark/use-presence.ts";
import { splitPresenceProps } from "@spark/presence/react/ark/split-presence-props.ts";
import { usePresence } from "@spark/presence/react/ark/use-presence.ts";
import type { UseTourReturn } from "./use-tour.ts";
import { TourProvider } from "./use-tour-context.ts";

export interface TourRootBaseProps extends UsePresenceProps {
  tour: UseTourReturn
}
export interface TourRootProps extends TourRootBaseProps {
  children?: ReactNode | undefined
}

export const TourRoot = (props: TourRootProps) => {
  const [presenceProps, { children, tour }] = splitPresenceProps(props)
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps)
  const presence = usePresence(mergeProps({ present: tour.open }, presenceProps))

  return (
    <TourProvider value={tour}>
      <RenderStrategyPropsProvider value={renderStrategyProps}>
        <PresenceProvider value={presence}>{children}</PresenceProvider>
      </RenderStrategyPropsProvider>
    </TourProvider>
  )
}
