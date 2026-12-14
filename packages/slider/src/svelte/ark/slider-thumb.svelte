<script module lang="ts">
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ThumbProps } from '../../common/zag/slider/index.ts'

  export interface SliderThumbBaseProps extends ThumbProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface SliderThumbProps extends HTMLProps<'div'>, SliderThumbBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { useSliderContext } from "./use-slider-context.ts";
  import SliderThumbPropsProvider from './slider-thumb-props-provider.svelte'

  let { ref = $bindable(null), ...props }: SliderThumbProps = $props()
  const [thumbProps, localProps] = $derived(createSplitProps<ThumbProps>()(props, ['index', 'name']))
  const slider = useSliderContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps({ 'aria-describedby': field?.()?.ariaDescribedby }, slider().getThumbProps(thumbProps), localProps))
</script>

<SliderThumbPropsProvider value={thumbProps}>
  <Ark as="div" bind:ref {...mergedProps} />
</SliderThumbPropsProvider>
