<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SliderValueTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {
    children?: Snippet
  }
  export interface SliderValueTextProps extends HTMLProps<'span'>, SliderValueTextBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSliderContext } from "./use-slider-context.ts";

  let { ref = $bindable(null), children, ...props }: SliderValueTextProps = $props()
  const slider = useSliderContext()
  const mergedProps = $derived(mergeProps(slider().getValueTextProps(), props))
</script>

<Ark as="span" bind:ref {...mergedProps}>
  {#if children}
    {@render children()}
  {:else}
    {slider().value.join(', ')}
  {/if}
</Ark>
