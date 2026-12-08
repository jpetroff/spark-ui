<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseEditableReturn } from "./use-editable.svelte.ts";

  export interface EditableRootProviderBaseProps extends PolymorphicProps<'div'>, RefAttribute {
    value: UseEditableReturn
  }
  export interface EditableRootProviderProps extends Assign<HTMLProps<'div'>, EditableRootProviderBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { EditableProvider } from "./use-editable-context.ts";

  let { ref = $bindable(null), value, ...props }: EditableRootProviderProps = $props()

  EditableProvider(() => value())

  const mergedProps = $derived(mergeProps(value().getRootProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
