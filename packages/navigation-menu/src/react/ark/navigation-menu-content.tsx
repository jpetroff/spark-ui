'use client'

import type { ContentProps } from '../../common/zag/navigation-menu/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { useComposedRefs } from "@spark/shared/react/ark/utils/compose-refs.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { useRenderStrategyPropsContext } from "@spark/shared/react/ark/utils/render-strategy.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { Portal } from "@spark/portal/react/ark/portal.tsx";
import { PresenceGate } from "@spark/presence/react/ark/presence-gate.tsx";
import { PresenceProvider } from "@spark/presence/react/ark/use-presence-context.ts";
import { usePresence } from "@spark/presence/react/ark/use-presence.ts";
import { useNavigationMenuContext } from "./use-navigation-menu-context.ts";
import { useNavigationMenuItemPropsContext } from "./use-navigation-menu-item-props-context.ts";

export interface NavigationMenuContentBaseProps extends Partial<ContentProps>, PolymorphicProps {}
export interface NavigationMenuContentProps extends Assign<HTMLProps<'div'>, NavigationMenuContentBaseProps> {}

const splitContentProps = createSplitProps<ContentProps>()

export const NavigationMenuContent = forwardRef<HTMLDivElement, NavigationMenuContentProps>((props, ref) => {
  const api = useNavigationMenuContext()
  const itemContext = useNavigationMenuItemPropsContext()

  const value = props.value ?? itemContext?.value
  const [contentProps, localProps] = splitContentProps({ ...props, value }, ['value'])

  const renderStrategyProps = useRenderStrategyPropsContext()
  const presence = usePresence({ ...renderStrategyProps, present: api.value === value })
  const mergedProps = mergeProps(api.getContentProps(contentProps), presence.getPresenceProps(), localProps)
  const composedRefs = useComposedRefs(presence.ref, ref)

  const content = (
    <PresenceProvider value={presence}>
      <PresenceGate presence={presence}>
        <ark.div {...mergedProps} ref={composedRefs} />
      </PresenceGate>
    </PresenceProvider>
  )

  const viewportNode = api.isViewportRendered ? api.getViewportNode() : null
  if (api.isViewportRendered && viewportNode) {
    return (
      <>
        <div {...api.getViewportProxyProps(contentProps)} />
        <div {...api.getTriggerProxyProps(contentProps)} />
        <Portal container={{ current: viewportNode }}>{content}</Portal>
      </>
    )
  }

  return content
})

NavigationMenuContent.displayName = 'NavigationMenuContent'
