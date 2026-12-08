<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface SliderHiddenInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface SliderHiddenInputProps extends HTMLProps<'input'>, SliderHiddenInputBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useSliderContext } from "./use-slider-context.ts";
  import { useSliderThumbPropsContext } from "./use-slider-thumb-props-context.ts";

  let { ref = $bindable(null), ...props }: SliderHiddenInputProps = $props()
  const slider = useSliderContext()
  const thumbProps = useSliderThumbPropsContext()
  const mergedProps = $derived(mergeProps(slider().getHiddenInputProps(thumbProps()), props))
</script>

<Ark as="input" bind:ref {...mergedProps} />
