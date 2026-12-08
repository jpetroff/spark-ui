<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ColorPickerChannelSliderThumbBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerChannelSliderThumbProps extends Assign<
    HTMLProps<'div'>,
    ColorPickerChannelSliderThumbBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerChannelPropsContext } from "./use-color-picker-channel-props-context.ts";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import { useColorPickerFormatPropsContext } from "./use-color-picker-format-context.ts";

  let { ref = $bindable(null), ...props }: ColorPickerChannelSliderThumbProps = $props()

  const colorPicker = useColorPickerContext()

  const channelProps = useColorPickerChannelPropsContext()
  const formatProps = useColorPickerFormatPropsContext()
  const channelSliderProps = $derived({ ...channelProps(), ...formatProps() })

  const mergedProps = $derived(mergeProps(colorPicker().getChannelSliderThumbProps(channelSliderProps), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
