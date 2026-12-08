<script module lang="ts">
  import type { InputProps } from '../../common/zag/pin-input/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface PinInputInputBaseProps extends InputProps, PolymorphicProps<'input'>, RefAttribute {}
  export interface PinInputInputProps extends Assign<HTMLProps<'input'>, PinInputInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePinInputContext } from "./use-pin-input-context.ts";

  let { ref = $bindable(null), ...props }: PinInputInputProps = $props()
  const pinInput = usePinInputContext()

  const [inputProps, localProps] = $derived(createSplitProps<InputProps>()(props, ['index']))

  const mergedProps = $derived(mergeProps(pinInput().getInputProps(inputProps), localProps))
</script>

<Ark as="input" bind:ref {...mergedProps} />
