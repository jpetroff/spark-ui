<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ColorPickerTransparencyGridBaseProps
    extends TransparencyGridProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface ColorPickerTransparencyGridProps extends Assign<
    HTMLProps<'div'>,
    ColorPickerTransparencyGridBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useColorPickerContext } from "./use-color-picker-context.ts";
  import type { TransparencyGridProps } from '../../common/zag/color-picker/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";

  let { ref = $bindable(null), ...props }: ColorPickerTransparencyGridProps = $props()

  const [gridProps, localProps] = $derived(createSplitProps<TransparencyGridProps>()(props, ['size']))

  const colorPicker = useColorPickerContext()
  const mergedProps = $derived(mergeProps(colorPicker().getTransparencyGridProps(gridProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
