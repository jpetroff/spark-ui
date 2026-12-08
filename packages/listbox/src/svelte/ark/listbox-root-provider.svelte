<script lang="ts" module>
  import type { Snippet } from 'svelte'

  interface RootProviderProps<T extends CollectionItem> {
    value: UseListboxReturn<T>
  }

  export interface ListboxRootProviderBaseProps<T extends CollectionItem>
    extends PolymorphicProps<'div'>, RootProviderProps<T> {}
  export interface ListboxRootProviderProps<T extends CollectionItem> extends Assign<
    HTMLProps<'div'>,
    ListboxRootProviderBaseProps<T>
  > {}

  export type ListboxRootProviderComponent<P = {}> = <T extends CollectionItem>(
    props: Assign<ListboxRootProviderProps<T>, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import type { CollectionItem } from "@spark/collection/svelte/ark/list-collection.ts";
  import type { UseListboxReturn } from "./use-listbox.svelte.ts";
  import { ListboxProvider } from "./use-listbox-context.ts";

  let { value, ...props }: ListboxRootProviderProps<T> = $props()

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))

  ListboxProvider(() => value())
</script>

<Ark as="div" {...mergedProps} />
