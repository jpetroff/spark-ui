<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { Snippet } from 'svelte'
  import type { UsePaginationReturn } from "./use-pagination.svelte.ts";

  export interface RootProviderProps {
    value: UsePaginationReturn
    children?: Snippet
  }

  export interface PaginationRootProviderBaseProps extends PolymorphicProps<'nav'>, RootProviderProps, RefAttribute {}
  export interface PaginationRootProviderProps extends Assign<HTMLProps<'nav'>, PaginationRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PaginationProvider } from "./use-pagination-context.ts";

  let { ref = $bindable(null), value, ...props }: PaginationRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  PaginationProvider(() => value())
</script>

<Ark as="nav" bind:ref {...mergedProps} />
