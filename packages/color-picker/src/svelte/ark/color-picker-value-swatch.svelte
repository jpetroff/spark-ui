<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { SwatchProps } from '../../common/zag/color-picker/index.ts'

  interface ValueSwatchProps extends Omit<SwatchProps, 'value'> {}

  export interface ColorPickerValueSwatchBaseProps extends ValueSwatchProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerValueSwatchProps extends Assign<HTMLProps<'div'>, ColorPickerValueSwatchBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import { ColorPickerSwatchPropsProvider } from "./use-color-picker-swatch-props-context.ts";

  let { ref = $bindable(null), ...props }: ColorPickerValueSwatchProps = $props()

  const [valueSwatchProps, localProps] = $derived(createSplitProps<ValueSwatchProps>()(props, ['respectAlpha']))

  const colorPicker = useColorPickerContext()

  const swatchProps = $derived({
    ...valueSwatchProps,
    value: colorPicker().valueAsString,
  })

  const mergedProps = $derived(mergeProps(colorPicker().getSwatchProps(swatchProps), localProps))

  ColorPickerSwatchPropsProvider(() => swatchProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
