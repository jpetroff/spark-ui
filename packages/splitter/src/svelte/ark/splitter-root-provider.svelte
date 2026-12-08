<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseSplitterReturn } from "./use-splitter.svelte.ts";

  export interface SplitterRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseSplitterReturn
  }
  export interface SplitterRootProviderProps extends Assign<HTMLProps<'div'>, SplitterRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { SplitterProvider } from "./use-splitter-context.ts";

  let { ref = $bindable(null), value, ...props }: SplitterRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  SplitterProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
