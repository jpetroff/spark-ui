<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface EditableControlBaseProps extends PolymorphicProps<'div'>, RefAttribute {}
  export interface EditableControlProps extends Assign<HTMLProps<'div'>, EditableControlBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useEditableContext } from "./use-editable-context.ts";

  let { ref = $bindable(null), ...props }: EditableControlProps = $props()

  const editable = useEditableContext()
  const mergedProps = $derived(mergeProps(editable().getControlProps(), props))
</script>

<Ark as="div" bind:ref {...mergedProps} />
