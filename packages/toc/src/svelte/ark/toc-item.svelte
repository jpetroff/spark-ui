<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/toc/index.ts'

  export interface TocItemBaseProps extends ItemProps, PolymorphicProps<'li'>, RefAttribute {}
  export interface TocItemProps extends Assign<HTMLProps<'li'>, TocItemBaseProps> {}
</script>

<script lang="ts">
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTocContext } from "./use-toc-context.ts";
  import { TocItemPropsProvider } from "./use-toc-item-props-context.ts";

  let { ref = $bindable(null), ...props }: TocItemProps = $props()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['item']))
  const toc = useTocContext()
  const mergedProps = $derived(mergeProps(toc().getItemProps(itemProps), localProps))

  TocItemPropsProvider(() => itemProps)
</script>

<Ark as="li" bind:ref {...mergedProps} />
