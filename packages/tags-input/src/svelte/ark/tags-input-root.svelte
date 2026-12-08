<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseTagsInputProps } from "./use-tags-input.svelte.ts";

  export interface TagsInputRootBaseProps extends UseTagsInputProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface TagsInputRootProps extends Assign<HTMLProps<'div'>, TagsInputRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { TagsInputProvider } from "./use-tags-input-context.ts";
  import { useTagsInput } from "./use-tags-input.svelte.ts";

  let {
    ref = $bindable(null),
    value = $bindable<string[]>(),
    inputValue = $bindable<string>(),
    ...props
  }: TagsInputRootProps = $props()

  const [useTagsInputProps, localProps] = $derived(
    createSplitProps<UseTagsInputProps>()(props, [
      'addOnPaste',
      'allowDuplicates',
      'allowOverflow',
      'autoFocus',
      'blurBehavior',
      'defaultInputValue',
      'defaultValue',
      'delimiter',
      'disabled',
      'editable',
      'form',
      'id',
      'ids',
      'inputValue',
      'invalid',
      'max',
      'maxLength',
      'name',
      'onFocusOutside',
      'onHighlightChange',
      'onInputValueChange',
      'onInteractOutside',
      'onPointerDownOutside',
      'onValueChange',
      'onValueInvalid',
      'placeholder',
      'readOnly',
      'required',
      'sanitizeValue',
      'translations',
      'validate',
      'value',
    ]),
  )

  const providedId = $props.id()

  const machineProps = $derived.by<UseTagsInputProps>(() => {
    return {
      ...useTagsInputProps,
      id: useTagsInputProps.id ?? providedId,
      value,
      inputValue,
      onValueChange: (details) => {
        useTagsInputProps.onValueChange?.(details)
        value = details.value
      },
      onInputValueChange: (details) => {
        useTagsInputProps.onInputValueChange?.(details)
        inputValue = details.inputValue
      },
    }
  })

  const tagsInput = useTagsInput(() => machineProps)
  const mergedProps = $derived(mergeProps(tagsInput().getRootProps(), localProps))

  TagsInputProvider(tagsInput)
</script>

<Ark as="div" bind:ref {...mergedProps} />
