<script lang="ts" module>
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAngleSliderReturn } from "./use-angle-slider.svelte.ts";

  interface RootProviderProps {
    value: UseAngleSliderReturn
  }

  export interface AngleSliderRootProviderBaseProps extends RootProviderProps, RefAttribute {}
  export interface AngleSliderRootProviderProps extends Assign<HTMLProps<'div'>, AngleSliderRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AngleSliderProvider } from "./use-angle-slider-context.ts";

  let { ref = $bindable(null), value: angleSlider, ...localProps }: AngleSliderRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(angleSlider().getRootProps(), localProps))

  AngleSliderProvider(() => angleSlider())
</script>

<Ark as="div" bind:ref {...mergedProps} />
