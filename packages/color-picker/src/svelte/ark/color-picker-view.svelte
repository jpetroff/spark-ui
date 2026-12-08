<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ColorFormat } from '../../common/zag/color-picker/index.ts'

  interface FormatOptions {
    format: ColorFormat
  }

  export interface ColorPickerViewBaseProps extends FormatOptions, PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerViewProps extends Assign<HTMLProps<'div'>, ColorPickerViewBaseProps> {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import { colorPickerAnatomy } from "./color-picker.anatomy.ts";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { ColorPickerFormatPropsProvider } from "./use-color-picker-format-context.ts";

  let { ref = $bindable(null), ...props }: ColorPickerViewProps = $props()
  const [formatProps, localProps] = $derived(createSplitProps<FormatOptions>()(props, ['format']))

  const colorPicker = useColorPickerContext()

  ColorPickerFormatPropsProvider(() => formatProps)
</script>

{#if colorPicker().format === formatProps.format}
  <Ark as="div" bind:ref data-format={formatProps.format} {...colorPickerAnatomy.build().view.attrs} {...localProps} />
{/if}
