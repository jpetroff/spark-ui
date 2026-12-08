<script lang="ts">
  import { RenderStrategyPropsProvider } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
import { splitRenderStrategyProps } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import type { Snippet } from 'svelte'
  import { PresenceProvider } from "@spark/presence/svelte/ark/use-presence-context.ts";
import { splitPresenceProps } from "@spark/presence/svelte/ark/split-presence-props.svelte.ts";
import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
import { type UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { TourProvider } from "./use-tour-context.ts";
  import type { UseTourReturn } from "./use-tour.svelte.ts";

  export interface TourRootBaseProps extends UsePresenceProps {
    tour: UseTourReturn
    children?: Snippet
  }
  export interface TourRootProps extends TourRootBaseProps {}

  const props: TourRootProps = $props()

  const [presenceProps, localProps] = $derived(splitPresenceProps(props))
  const [renderStrategyProps] = $derived(splitRenderStrategyProps(presenceProps))

  const presence = usePresence(() => ({
    present: localProps.tour().open,
    ...presenceProps,
  }))

  TourProvider(() => localProps.tour())
  RenderStrategyPropsProvider(() => renderStrategyProps)
  PresenceProvider(presence)
</script>

{@render localProps.children?.()}
