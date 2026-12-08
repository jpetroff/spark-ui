<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UsePinInputProps } from "./use-pin-input.svelte.ts";

  export interface PinInputRootBaseProps extends UsePinInputProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface PinInputRootProps extends Assign<HTMLProps<'div'>, PinInputRootBaseProps> {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { PinInputProvider } from "./use-pin-input-context.ts";
  import { usePinInput } from "./use-pin-input.svelte.ts";

  let { ref = $bindable(null), value = $bindable(), ...props }: PinInputRootProps = $props()
  const providedId = $props.id()

  const [usePinInputProps, localProps] = $derived(
    createSplitProps<UsePinInputProps>()(props, [
      'autoFocus',
      'autoSubmit',
      'blurOnComplete',
      'count',
      'defaultValue',
      'disabled',
      'form',
      'id',
      'ids',
      'invalid',
      'mask',
      'name',
      'onValueChange',
      'onValueComplete',
      'onValueInvalid',
      'otp',
      'pattern',
      'placeholder',
      'readOnly',
      'required',
      'sanitizeValue',
      'selectOnFocus',
      'translations',
      'type',
      'value',
    ]),
  )

  const resolvedProps = $derived<UsePinInputProps>({
    ...usePinInputProps,
    id: usePinInputProps.id ?? providedId,
    value,
    onValueChange(details) {
      usePinInputProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
  })

  const pinInput = usePinInput(() => resolvedProps)
  const mergedProps = $derived(mergeProps(pinInput().getRootProps(), localProps))

  PinInputProvider(pinInput)
</script>

<Ark as="div" bind:ref {...mergedProps} />
