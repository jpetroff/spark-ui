<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TourArrowTipBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TourArrowTipProps extends HTMLProps<'div'>, TourArrowTipBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTourContext } from "./use-tour-context.ts";

  let { ref = $bindable(null), ...props }: TourArrowTipProps = $props()

  const tour = useTourContext()
  const mergedProps = $derived(mergeProps(tour().getArrowTipProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
