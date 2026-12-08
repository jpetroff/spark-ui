<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ColorPickerChannelSliderValueTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {}
  export interface ColorPickerChannelSliderValueTextProps extends Assign<
    HTMLProps<'span'>,
    ColorPickerChannelSliderValueTextBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerChannelPropsContext } from "./use-color-picker-channel-props-context.ts";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";

  let { ref = $bindable(null), ...props }: ColorPickerChannelSliderValueTextProps = $props()

  const locale = useLocaleContext()

  const colorPicker = useColorPickerContext()
  const channelProps = useColorPickerChannelPropsContext()
  const mergedProps = $derived(mergeProps(colorPicker().getChannelSliderValueTextProps(channelProps()), props))
</script>

<Ark as="span" bind:ref {...mergedProps}>
  {#if props.children}
    {@render props.children()}
  {:else}
    {colorPicker().getChannelValueText(channelProps().channel, locale().locale)}
  {/if}
</Ark>
