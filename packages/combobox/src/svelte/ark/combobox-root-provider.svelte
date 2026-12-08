<script lang="ts" module>
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { Snippet } from 'svelte'
  import type { CollectionItem } from "@spark/collection/svelte/ark/list-collection.ts";
  import type { UsePresenceProps } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import type { UseComboboxReturn } from "./use-combobox.svelte.ts";

  interface RootProviderProps<T extends CollectionItem> {
    value: UseComboboxReturn<T>
  }

  export interface ComboboxRootProviderBaseProps<T extends CollectionItem>
    extends RootProviderProps<T>, UsePresenceProps, PolymorphicProps<'div'>, RefAttribute {
    children?: Snippet
  }
  export interface ComboboxRootProviderProps<T extends CollectionItem> extends Assign<
    HTMLProps<'div'>,
    ComboboxRootProviderBaseProps<T>
  > {}

  export type ComboboxRootProviderComponent<P = {}> = <T extends CollectionItem>(
    props: Assign<ComboboxRootProviderProps<T>, P>,
  ) => Snippet
</script>

<script lang="ts" generics="T extends CollectionItem">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PresenceProvider } from "@spark/presence/svelte/ark/use-presence-context.ts";
import { splitPresenceProps } from "@spark/presence/svelte/ark/split-presence-props.svelte.ts";
import { usePresence } from "@spark/presence/svelte/ark/use-presence.svelte.ts";
  import { ComboboxProvider } from "./use-combobox-context.ts";

  let { ref = $bindable(null), value, children, ...props }: ComboboxRootProviderProps<T> = $props()

  const [presenceProps, otherProps] = $derived(splitPresenceProps(props))
  const presence = usePresence(() => mergeProps({ present: value().open }, presenceProps))
  const mergedProps = $derived(mergeProps(value().getRootProps(), otherProps))

  ComboboxProvider(() => value())
  PresenceProvider(presence)
</script>

<Ark as="div" bind:ref {...mergedProps}>
  {@render children?.()}
</Ark>
