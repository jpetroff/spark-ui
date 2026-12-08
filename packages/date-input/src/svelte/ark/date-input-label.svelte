<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface DateInputLabelBaseProps extends PolymorphicProps<'label'>, RefAttribute {}
  export interface DateInputLabelProps extends Assign<HTMLProps<'label'>, DateInputLabelBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useDateInputContext } from "./use-date-input-context.ts";

  let { ref = $bindable(null), ...props }: DateInputLabelProps = $props()

  const dateInput = useDateInputContext()
  const mergedProps = $derived(mergeProps(dateInput().getLabelProps(), props))
</script>

<Ark as="label" bind:ref {...mergedProps} />
