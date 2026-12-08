<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import type { UseColorPickerProps } from "./use-color-picker.svelte.ts";

  export interface ColorPickerRootBaseProps
    extends UseColorPickerProps, UsePresenceProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerRootProps extends Assign<HTMLProps<'div'>, ColorPickerRootBaseProps> {}
</script>

<script lang="ts">
  import type { Color, ColorFormat } from '@spark/shared/common/zag/color-utils/index.ts'
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PresenceProvider } from "@spark/presence/svelte/ark/use-presence-context.ts";
import { splitPresenceProps } from "@spark/presence/svelte/ark/split-presence-props.svelte.ts";
import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { splitColorPickerProps } from "./split-color-picker-props.svelte.ts";
  import { ColorPickerProvider } from "./use-color-picker-context.ts";
  import { useColorPicker } from "./use-color-picker.svelte.ts";

  let {
    ref = $bindable(null),
    value = $bindable<Color>(),
    open = $bindable<boolean>(),
    format = $bindable<ColorFormat>(),
    ...props
  }: ColorPickerRootProps = $props()
  const providedId = $props.id()

  const [presenceProps, colorPickerProps] = $derived(splitPresenceProps(props))
  const [useColorPickerProps, localProps] = $derived(splitColorPickerProps(colorPickerProps))

  const machineProps = $derived<UseColorPickerProps>({
    ...useColorPickerProps,
    id: useColorPickerProps.id ?? providedId,
    value,
    open,
    format,
    onValueChange(details) {
      useColorPickerProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    onOpenChange(details) {
      useColorPickerProps.onOpenChange?.(details)
      if (open !== undefined) open = details.open
    },
    onFormatChange(details) {
      useColorPickerProps.onFormatChange?.(details)
      if (format !== undefined) format = details.format
    },
  })

  const colorPicker = useColorPicker(() => machineProps)
  const presence = usePresence(() => ({ present: colorPicker().open, ...presenceProps }))

  const mergedProps = $derived(mergeProps(colorPicker().getRootProps(), localProps))

  ColorPickerProvider(colorPicker)
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps} />
