<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface ComboboxEmptyBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface ComboboxEmptyProps extends Assign<HTMLProps<'div'>, ComboboxEmptyBaseProps> {}
</script>

<script lang="ts">
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { comboboxAnatomy } from "./combobox.anatomy.ts";
  import { useComboboxContext } from "./use-combobox-context.ts";

  const parts = comboboxAnatomy.build()

  let { ref = $bindable(null), ...props }: ComboboxEmptyProps = $props()

  const combobox = useComboboxContext()
  const isEmpty = $derived(combobox().collection.size === 0)
</script>

{#if isEmpty}
  <Ark as="div" bind:ref {...parts.empty.attrs} {...props} role="presentation" />
{/if}
