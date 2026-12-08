<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
  import type { UseDateInputReturn } from "./use-date-input.svelte.ts";

  interface RootProviderProps {
    value: UseDateInputReturn
  }

  export interface DateInputRootProviderBaseProps extends RootProviderProps, PolymorphicProps<'div'> {}
  export interface DateInputRootProviderProps extends Assign<HTMLProps<'div'>, DateInputRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { DateInputProvider } from "./use-date-input-context.ts";

  const { value, ...props }: DateInputRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  DateInputProvider(() => value())
</script>

<Ark as="div" {...mergedProps} />
