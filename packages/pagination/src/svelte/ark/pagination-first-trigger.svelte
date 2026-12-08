<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { PaginationAnchorProps } from "./use-pagination.svelte.ts";

  export interface PaginationFirstTriggerBaseProps extends PolymorphicProps<'button' | 'a'>, RefAttribute {}
  export interface PaginationFirstTriggerProps extends Assign<
    HTMLProps<'button'> & PaginationAnchorProps,
    PaginationFirstTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePaginationContext } from "./use-pagination-context.ts";

  let { ref = $bindable(null), ...props }: PaginationFirstTriggerProps = $props()
  const pagination = usePaginationContext()
  const mergedProps = $derived(mergeProps(pagination().getFirstTriggerProps(), props))
</script>

{#if pagination().type === 'link'}
  <Ark as="a" bind:ref {...mergedProps} />
{:else}
  <Ark as="button" bind:ref {...mergedProps} />
{/if}
