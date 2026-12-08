<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseEditableProps } from "./use-editable.svelte.ts";

  export interface EditableRootBaseProps extends UseEditableProps, RefAttribute {}
  export interface EditableRootProps extends Assign<HTMLProps<'div'>, EditableRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { splitEditableProps } from "./editable-split-props.ts";
  import { EditableProvider } from "./use-editable-context.ts";
  import { useEditable } from "./use-editable.svelte.ts";

  let {
    ref = $bindable(null),
    value = $bindable(),
    edit = $bindable<boolean>(),
    ...props
  }: EditableRootProps = $props()

  const providedId = $props.id()

  const [useEditableProps, localProps] = $derived(splitEditableProps(props))

  const machineProps = $derived.by<UseEditableProps>(() => {
    return {
      ...useEditableProps,
      id: useEditableProps.id ?? providedId,
      value,
      edit,
      onValueChange(details) {
        useEditableProps.onValueChange?.(details)
        if (value !== undefined) value = details.value
      },
      onEditChange(details) {
        useEditableProps.onEditChange?.(details)
        if (edit !== undefined) edit = details.edit
      },
    }
  })

  const editable = useEditable(() => machineProps)
  const mergedProps = $derived(mergeProps(editable().getRootProps(), localProps))

  EditableProvider(editable)
</script>

<Ark as="div" bind:ref {...mergedProps} />
