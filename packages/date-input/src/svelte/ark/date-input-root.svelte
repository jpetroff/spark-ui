<script module lang="ts">
  import type { Assign } from "@spark/shared/svelte/ark/types.ts";
import type { HTMLProps } from "@spark/shared/svelte/ark/types.ts";
import type { PolymorphicProps } from "@spark/shared/svelte/ark/types.ts";
import type { RefAttribute } from "@spark/shared/svelte/ark/types.ts";
  import type { UseDateInputProps } from "./use-date-input.svelte.ts";

  export interface DateInputRootBaseProps extends UseDateInputProps, PolymorphicProps<'div'>, RefAttribute {}
  export interface DateInputRootProps extends Assign<HTMLProps<'div'>, DateInputRootBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@spark/shared/svelte/zag/index.ts'
  import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
  import { default as Ark } from "@spark/shared/svelte/ark/components/factory/factory.svelte";
  import { useDateInput } from "./use-date-input.svelte.ts";
  import { DateInputProvider } from "./use-date-input-context.ts";

  let {
    ref = $bindable(null),
    value = $bindable(),
    placeholderValue = $bindable(),
    ...props
  }: DateInputRootProps = $props()
  const providedId = $props.id()

  const [useDateInputProps, localProps] = $derived(
    createSplitProps<UseDateInputProps>()(props, [
      'disabled',
      'id',
      'ids',
      'invalid',
      'locale',
      'max',
      'min',
      'name',
      'form',
      'onFocusChange',
      'onPlaceholderChange',
      'onValueChange',
      'readOnly',
      'required',
      'selectionMode',
      'timeZone',
      'hideTimeZone',
      'translations',
      'value',
      'defaultValue',
      'hourCycle',
      'granularity',
      'shouldForceLeadingZeros',
      'allSegments',
      'formatter',
      'placeholderValue',
      'defaultPlaceholderValue',
      'format',
      'createCalendar',
      'isDateUnavailable',
    ]),
  )

  const resolvedProps = $derived<UseDateInputProps>({
    ...useDateInputProps,
    id: useDateInputProps.id ?? providedId,
    value,
    placeholderValue,
    onValueChange(details) {
      useDateInputProps.onValueChange?.(details)
      if (value !== undefined) value = details.value
    },
    onPlaceholderChange(details) {
      useDateInputProps.onPlaceholderChange?.(details)
      if (placeholderValue !== undefined) placeholderValue = details.placeholderValue
    },
  })

  const dateInput = useDateInput(() => resolvedProps)
  const mergedProps = $derived(mergeProps(dateInput().getRootProps(), localProps))

  DateInputProvider(dateInput)
</script>

<Ark as="div" bind:ref {...mergedProps} />
