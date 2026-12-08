<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ColorStringFormat } from '@spark/shared/common/zag/color-utils/index.ts'

  export interface ColorPickerValueTextBaseProps extends PolymorphicProps<'span'>, RefAttribute {
    format?: ColorStringFormat
  }
  export interface ColorPickerValueTextProps extends Assign<HTMLProps<'span'>, ColorPickerValueTextBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerContext } from "./use-color-picker-context.ts";

  let { ref = $bindable(null), children, format, ...props }: ColorPickerValueTextProps = $props()

  const colorPicker = useColorPickerContext()
  const mergedProps = $derived(mergeProps(colorPicker().getValueTextProps(), props))
  const valueAsString = $derived(format ? colorPicker().value.toString(format) : colorPicker().valueAsString)
</script>

<Ark as="span" bind:ref {...mergedProps}>
  {#if children}
    {@render children()}
  {:else}
    {valueAsString}
  {/if}
</Ark>
