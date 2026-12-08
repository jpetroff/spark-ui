<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TourBackdropBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TourBackdropProps extends HTMLProps<'div'>, TourBackdropBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { useTourContext } from "./use-tour-context.ts";
  import { useRenderStrategyPropsContext } from "@spark/shared/svelte/ark/utils/render-strategy.ts";

  let { ref = $bindable(null), ...props }: TourBackdropProps = $props()
  const renderStrategyProps = useRenderStrategyPropsContext()

  const tour = useTourContext()
  const presence = usePresence(() => ({
    ...renderStrategyProps(),
    present: tour().open,
  }))

  const mergedProps = $derived(mergeProps(tour().getBackdropProps(), presence().getPresenceProps(), props))

  function setNode(node: Element | null) {
    presence().setNode(node)
  }
</script>

{#if !presence().unmounted}
  <Ark as="div" bind:ref {...mergedProps} {@attach setNode} hidden={mergedProps.hidden || !tour().step?.backdrop} />
{/if}
