<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseTocReturn } from "./use-toc.svelte.ts";

  export interface TocRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseTocReturn
  }
  export interface TocRootProviderProps extends Assign<HTMLProps<'div'>, TocRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { TocProvider } from "./use-toc-context.ts";

  let { ref = $bindable(null), value, ...props }: TocRootProviderProps = $props()
  const mergedProps = $derived(mergeProps(value().getRootProps(), props))
  TocProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
