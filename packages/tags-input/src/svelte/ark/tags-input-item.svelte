<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { ItemProps } from '../../common/zag/tags-input/index.ts'

  export interface TagsInputItemBaseProps extends ItemProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface TagsInputItemProps extends Assign<HTMLProps<'div'>, TagsInputItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { useTagsInputContext } from "./use-tags-input-context.ts";
  import { TagsInputItemProvider } from "./use-tags-input-item-context.ts";
  import { TagsInputItemPropsProvider } from "./use-tags-input-item-props-context.ts";

  let { ref = $bindable(null), ...props }: TagsInputItemProps = $props()
  const tagsInput = useTagsInputContext()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['index', 'disabled', 'value']))
  const mergedProps = $derived(mergeProps(tagsInput().getItemProps(itemProps), localProps))

  TagsInputItemProvider(() => tagsInput().getItemState(itemProps))
  TagsInputItemPropsProvider(() => itemProps)
</script>

<Ark as="div" bind:ref {...mergedProps} />
