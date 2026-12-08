<script lang="ts" module>
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface AngleSliderLabelBaseProps extends PolymorphicProps<'label'>, RefAttribute {}
  export interface AngleSliderLabelProps extends HTMLProps<'label'>, AngleSliderLabelBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useAngleSliderContext } from "./use-angle-slider-context.ts";

  let { ref = $bindable(null), ...props }: AngleSliderLabelProps = $props()
  const angleSlider = useAngleSliderContext()
  const mergedProps = $derived(mergeProps(angleSlider().getLabelProps(), props))
</script>

<Ark as="label" bind:ref {...mergedProps} />
