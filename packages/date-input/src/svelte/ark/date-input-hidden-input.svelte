<script module lang="ts">
  import type { HiddenInputProps } from '../../common/zag/date-input/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface DateInputHiddenInputBaseProps extends PolymorphicProps<'input'>, RefAttribute, HiddenInputProps {}
  export interface DateInputHiddenInputProps extends Assign<HTMLProps<'input'>, DateInputHiddenInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useDateInputContext } from "./use-date-input-context.ts";

  let { ref = $bindable(null), ...props }: DateInputHiddenInputProps = $props()

  const dateInput = useDateInputContext()
  const [hiddenInputProps, localProps] = $derived(createSplitProps<HiddenInputProps>()(props, ['index', 'name']))
  const mergedProps = $derived(mergeProps(dateInput().getHiddenInputProps(hiddenInputProps), localProps))
</script>

<Ark as="input" bind:ref {...mergedProps} />
