<script module lang="ts">
  import type { SnapPoint } from '../../common/zag/drawer/index.ts'
  import type { Snippet } from 'svelte'
  import type { UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import type { UseDrawerProps } from "./use-drawer.svelte.ts";

  export interface DrawerRootBaseProps extends UseDrawerProps, UsePresenceProps {}
  export interface DrawerRootProps extends DrawerRootBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { PresenceProvider } from "@spark/presence/svelte/ark/use-presence-context.ts";
import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { splitPresenceProps } from "@spark/presence/svelte/ark/split-presence-props.svelte.ts";
  import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { DrawerProvider } from "./use-drawer-context.ts";
  import { useDrawer } from "./use-drawer.svelte.ts";

  let {
    open = $bindable(),
    triggerValue = $bindable<string | null>(),
    snapPoint = $bindable<SnapPoint | null>(),
    children,
    ...props
  }: DrawerRootProps = $props()

  const providedId = $props.id()

  const [presenceProps, localProps] = $derived(splitPresenceProps(props))
  const [renderStrategyProps] = $derived(splitRenderStrategyProps(presenceProps))

  const machineProps = $derived.by<UseDrawerProps>(() => {
    return {
      ...localProps,
      id: localProps.id ?? providedId,
      open,
      triggerValue,
      snapPoint,
      onOpenChange(details) {
        localProps.onOpenChange?.(details)
        if (open !== undefined) open = details.open
      },
      onTriggerValueChange(details) {
        localProps.onTriggerValueChange?.(details)
        if (triggerValue !== undefined) triggerValue = details.value
      },
      onSnapPointChange(details) {
        localProps.onSnapPointChange?.(details)
        if (snapPoint !== undefined) snapPoint = details.snapPoint
      },
    }
  })

  const drawer = useDrawer(() => machineProps)

  const presenceMachineProps = $derived.by<UsePresenceProps>(() => ({
    ...presenceProps,
    present: drawer().open,
  }))

  const presence = usePresence(() => presenceMachineProps)

  DrawerProvider(drawer)
  RenderStrategyPropsProvider(() => renderStrategyProps)
  PresenceProvider(presence)
</script>

{@render children?.()}
