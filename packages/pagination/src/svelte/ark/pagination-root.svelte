<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePaginationProps } from "./use-pagination.svelte.ts";

  export interface PaginationRootBaseProps extends UsePaginationProps, PolymorphicProps<'nav'>, RefAttribute {}
  export interface PaginationRootProps extends Assign<HTMLProps<'nav'>, PaginationRootBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PaginationProvider } from "./use-pagination-context.ts";
  import { usePagination } from "./use-pagination.svelte.ts";

  let { ref = $bindable(null), page = $bindable(), pageSize = $bindable(), ...props }: PaginationRootProps = $props()
  const providedId = $props.id()

  const [paginationProps, localProps] = $derived(
    createSplitProps<UsePaginationProps>()(props, [
      'boundaryCount',
      'count',
      'defaultPage',
      'defaultPageSize',
      'getPageUrl',
      'id',
      'ids',
      'onPageChange',
      'onPageSizeChange',
      'page',
      'pageSize',
      'siblingCount',
      'translations',
      'type',
    ]),
  )

  const resolvedProps = $derived<UsePaginationProps>({
    ...paginationProps,
    id: paginationProps.id ?? providedId,
    page,
    pageSize,
    onPageChange(details) {
      paginationProps.onPageChange?.(details)
      if (page !== undefined) page = details.page
    },
    onPageSizeChange(details) {
      paginationProps.onPageSizeChange?.(details)
      if (pageSize !== undefined) pageSize = details.pageSize
    },
  })

  const pagination = usePagination(() => resolvedProps)
  const mergedProps = $derived(mergeProps(pagination().getRootProps(), localProps))

  PaginationProvider(pagination)
</script>

<Ark as="nav" bind:ref {...mergedProps} />
