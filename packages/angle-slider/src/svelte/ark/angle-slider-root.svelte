<script lang="ts" module>
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseAngleSliderProps } from "./use-angle-slider.svelte.ts";

  export interface AngleSliderRootBaseProps
    extends Optional<UseAngleSliderProps, 'id'>, PolymorphicProps<'div'>, RefAttribute {}
  export interface AngleSliderRootProps extends Assign<HTMLProps<'div'>, AngleSliderRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { AngleSliderProvider } from "./use-angle-slider-context.ts";
  import { useAngleSlider } from "./use-angle-slider.svelte.ts";

  let { ref = $bindable(null), value = $bindable(), ...props }: AngleSliderRootProps = $props()
  const providedId = $props.id()

  const [useAngleSliderProps, localProps] = $derived(
    createSplitProps<Optional<UseAngleSliderProps, 'id'>>()(props, [
      'id',
      'ids',
      'name',
      'invalid',
      'readOnly',
      'disabled',
      'onValueChangeEnd',
      'onValueChange',
      'defaultValue',
      'value',
      'step',
      'aria-label',
      'aria-labelledby',
    ]),
  )

  const resolvedProps = $derived<UseAngleSliderProps>({
    ...useAngleSliderProps,
    id: useAngleSliderProps.id ?? providedId,
    value,
    onValueChange(details) {
      useAngleSliderProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const angleSlider = useAngleSlider(() => resolvedProps)
  const mergedProps = $derived(mergeProps(angleSlider().getRootProps(), localProps))

  AngleSliderProvider(angleSlider)
</script>

<Ark as="div" bind:ref {...mergedProps} />
