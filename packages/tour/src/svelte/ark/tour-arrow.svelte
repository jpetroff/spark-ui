<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TourArrowBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface TourArrowProps extends HTMLProps<'div'>, TourArrowBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTourContext } from "./use-tour-context.ts";

  let { ref = $bindable(null), ...props }: TourArrowProps = $props()

  const tour = useTourContext()

  const mergedProps = $derived(mergeProps(tour().getArrowProps(), props))
</script>

{#if tour().step?.arrow}
  <Ark bind:ref as="div" {...mergedProps} />
{/if}
