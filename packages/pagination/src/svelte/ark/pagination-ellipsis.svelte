<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { EllipsisProps } from '../../common/zag/pagination/index.ts'

  export interface PaginationEllipsisBaseProps extends EllipsisProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface PaginationEllipsisProps extends Assign<HTMLProps<'div'>, PaginationEllipsisBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { usePaginationContext } from "./use-pagination-context.ts";

  let { ref = $bindable(null), ...props }: PaginationEllipsisProps = $props()
  const pagination = usePaginationContext()
  const [ellipsisProps, localProps] = $derived(createSplitProps<EllipsisProps>()(props, ['index']))
  const mergedProps = $derived(mergeProps(pagination().getEllipsisProps(ellipsisProps), localProps))
</script>

<Ark as="div" bind:ref {...mergedProps} />
