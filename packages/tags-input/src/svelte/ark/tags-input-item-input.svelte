<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface TagsInputItemInputBaseProps extends PolymorphicProps<'input'>, RefAttribute {}
  export interface TagsInputItemInputProps extends Assign<HTMLProps<'input'>, TagsInputItemInputBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useTagsInputContext } from "./use-tags-input-context.ts";
  import { useTagsInputItemPropsContext } from "./use-tags-input-item-props-context.ts";

  let { ref = $bindable(null), ...props }: TagsInputItemInputProps = $props()
  const tagsInput = useTagsInputContext()
  const itemProps = useTagsInputItemPropsContext()
  const mergedProps = $derived(mergeProps(tagsInput().getItemInputProps(itemProps()), props))
</script>

<Ark as="input" bind:ref {...mergedProps} />
