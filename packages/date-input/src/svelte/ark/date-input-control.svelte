<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface DateInputControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface DateInputControlProps extends Assign<HTMLProps<'div'>, DateInputControlBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useDateInputContext } from "./use-date-input-context.ts";

  let { ref = $bindable(null), ...props }: DateInputControlProps = $props()

  const dateInput = useDateInputContext()
  const mergedProps = $derived(mergeProps(dateInput().getControlProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
