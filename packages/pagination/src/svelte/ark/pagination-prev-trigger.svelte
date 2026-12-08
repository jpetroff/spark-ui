<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { PaginationAnchorProps } from "./use-pagination.svelte.ts";

  export interface PaginationPrevTriggerBaseProps extends PolymorphicProps<'button' | 'a'>, RefAttribute {}
  export interface PaginationPrevTriggerProps extends Assign<
    HTMLProps<'button'> & PaginationAnchorProps,
    PaginationPrevTriggerBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { usePaginationContext } from "./use-pagination-context.ts";

  let { ref = $bindable(null), ...props }: PaginationPrevTriggerProps = $props()
  const pagination = usePaginationContext()
  const mergedProps = $derived(mergeProps(pagination().getPrevTriggerProps(), props))
</script>

{#if pagination().type === 'link'}
  <Ark as="a" bind:ref {...mergedProps} />
{:else}
  <Ark as="button" bind:ref {...mergedProps} />
{/if}
