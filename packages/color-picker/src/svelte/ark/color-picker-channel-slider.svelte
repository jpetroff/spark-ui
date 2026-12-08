<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ChannelProps } from '../../common/zag/color-picker/index.ts'

  export interface ColorPickerChannelSliderBaseProps extends ChannelProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerChannelSliderProps extends Assign<HTMLProps<'div'>, ColorPickerChannelSliderBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { ColorPickerChannelPropsProvider } from "./use-color-picker-channel-props-context.ts";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import { useColorPickerFormatPropsContext } from "./use-color-picker-format-context.ts";

  let { ref = $bindable(null), ...props }: ColorPickerChannelSliderProps = $props()

  const [channelProps, localProps] = $derived(createSplitProps<ChannelProps>()(props, ['channel', 'orientation']))

  const colorPicker = useColorPickerContext()

  const formatProps = useColorPickerFormatPropsContext()
  const channelSliderProps = $derived({ ...channelProps, ...formatProps() })

  const mergedProps = $derived(mergeProps(colorPicker().getChannelSliderProps(channelSliderProps), localProps))

  ColorPickerChannelPropsProvider(() => channelProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
