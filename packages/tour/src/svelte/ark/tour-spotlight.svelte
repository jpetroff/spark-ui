<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TourSpotlightBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TourSpotlightProps extends HTMLProps<'div'>, TourSpotlightBaseProps {}
</script>

<script lang="ts">
  import { useRenderStrategyPropsContext } from "@spark/shared/svelte/ark/utils/render-strategy.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { useTourContext } from "./use-tour-context.ts";

  let { ref = $bindable(null), ...props }: TourSpotlightProps = $props()

  const tour = useTourContext()
  const renderStrategyProps = useRenderStrategyPropsContext()

  const presence = usePresence(() => ({
    present: tour().open,
    ...renderStrategyProps(),
  }))

  const mergedProps = $derived(mergeProps(tour().getSpotlightProps(), presence().getPresenceProps(), props))
  const hidden = $derived(mergedProps.hidden || !tour().step?.target?.())

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} {hidden} />
{/if}
