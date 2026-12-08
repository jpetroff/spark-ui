<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { PaginationAnchorProps } from "./use-pagination.svelte.ts";
  import type { ItemProps } from '../../common/zag/pagination/index.ts'

  export interface PaginationItemBaseProps extends ItemProps, PolymorphicProps<'button' | 'a'>, RefAttribute {}
  export interface PaginationItemProps extends Assign<
    HTMLProps<'button'> & PaginationAnchorProps,
    PaginationItemBaseProps
  > {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { usePaginationContext } from "./use-pagination-context.ts";

  let { ref = $bindable(null), ...props }: PaginationItemProps = $props()
  const pagination = usePaginationContext()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['value', 'type']))
  const mergedProps = $derived(mergeProps(pagination().getItemProps(itemProps), localProps))
</script>

{#if pagination().type === 'link'}
  <Ark as="a" bind:ref {...mergedProps} />
{:else}
  <Ark as="button" bind:ref {...mergedProps} />
{/if}
