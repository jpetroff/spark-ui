'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ReactNode } from 'react'
import { RenderStrategyPropsProvider } from "@spark/shared/react/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/react/ark/utils/render-strategy.ts";
import type { PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import type { UsePresenceProps } from "@spark/presence/react/ark/use-presence.ts";
import { PresenceProvider } from "@spark/presence/react/ark/use-presence-context.ts";
import { usePresence } from "@spark/presence/react/ark/use-presence.ts";
import { splitPresenceProps } from "@spark/presence/react/ark/split-presence-props.ts";
import type { UseDrawerReturn } from "./use-drawer.ts";
import { DrawerProvider } from "./use-drawer-context.ts";
interface RootProviderProps {
  value: UseDrawerReturn
}

export interface DrawerRootProviderBaseProps extends RootProviderProps, UsePresenceProps, PolymorphicProps {}
export interface DrawerRootProviderProps extends DrawerRootProviderBaseProps {
  children?: ReactNode | undefined
}

export const DrawerRootProvider = (props: DrawerRootProviderProps) => {
  const [presenceProps, { value: drawer, children }] = splitPresenceProps(props)
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps)
  const presence = usePresence(mergeProps({ present: drawer.open }, presenceProps))

  return (
    <DrawerProvider value={drawer}>
      <RenderStrategyPropsProvider value={renderStrategyProps}>
        <PresenceProvider value={presence}>{children}</PresenceProvider>
      </RenderStrategyPropsProvider>
    </DrawerProvider>
  )
}
