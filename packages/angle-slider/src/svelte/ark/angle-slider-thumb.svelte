<script lang="ts" module>
  import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface AngleSliderThumbBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface AngleSliderThumbProps extends HTMLProps<'div'>, AngleSliderThumbBaseProps {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
  import { useAngleSliderContext } from "./use-angle-slider-context.ts";

  let { ref = $bindable(null), ...props }: AngleSliderThumbProps = $props()
  const angleSlider = useAngleSliderContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const mergedProps = $derived(mergeProps({ 'aria-describedby': field?.()?.ariaDescribedby }, angleSlider().getThumbProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
