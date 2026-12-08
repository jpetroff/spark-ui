<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";

  export interface EditableLabelBaseProps extends PolymorphicProps<'label'>, RefAttribute {}
  export interface EditableLabelProps extends Assign<HTMLProps<'label'>, EditableLabelBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useEditableContext } from "./use-editable-context.ts";

  let { ref = $bindable(null), ...props }: EditableLabelProps = $props()

  const editable = useEditableContext()
  const mergedProps = $derived(mergeProps(editable().getLabelProps(), props))
</script>

<Ark as="label" bind:ref {...mergedProps} />
