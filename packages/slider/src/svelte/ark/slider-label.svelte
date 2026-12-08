<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SliderLabelBaseProps extends PolymorphicProps<'label'>, RefAttribute {}
  export interface SliderLabelProps extends HTMLProps<'label'>, SliderLabelBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSliderContext } from "./use-slider-context.ts";

  let { ref = $bindable(null), ...props }: SliderLabelProps = $props()
  const slider = useSliderContext()
  const mergedProps = $derived(mergeProps(slider().getLabelProps(), props))
</script>

<Ark as="label" bind:ref {...mergedProps} />
