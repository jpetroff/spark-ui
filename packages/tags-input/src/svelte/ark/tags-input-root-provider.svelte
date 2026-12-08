<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseTagsInputReturn } from "./use-tags-input.svelte.ts";

  export interface TagsInputRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseTagsInputReturn
  }
  export interface TagsInputRootProviderProps extends Assign<HTMLProps<'div'>, TagsInputRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { TagsInputProvider } from "./use-tags-input-context.ts";

  let { ref = $bindable(null), value, ...props }: TagsInputRootProviderProps = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  TagsInputProvider(() => value())
</script>

<Ark as="div" bind:ref {...mergedProps} />
