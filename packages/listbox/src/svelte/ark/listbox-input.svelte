<script module lang="ts">
  import type { InputProps } from '../../common/zag/listbox/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ListboxInputBaseProps extends InputProps, PolymorphicProps<'input'>, RefAttribute {}
  export interface ListboxInputProps extends Assign<HTMLProps<'input'>, ListboxInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useListboxContext } from "./use-listbox-context.ts";

  let { ref = $bindable(null), ...props }: ListboxInputProps = $props()

  const [inputProps, localProps] = $derived(
    createSplitProps<InputProps>()(props, ['autoHighlight', 'keyboardPriority']),
  )
  const listbox = useListboxContext()
  const mergedProps = $derived(mergeProps(listbox().getInputProps(inputProps), localProps))
</script>

<Ark as="input" bind:ref {...mergedProps} />
