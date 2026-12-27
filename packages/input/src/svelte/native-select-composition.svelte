<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { NativeSelectProps } from '../svelte.ts'
  import { Field } from '@spark/field/svelte/ark/index.ts'
  import InputControl from './input-control.svelte'

  let {
    startIcon,
    endIcon,
    endSlot,
    parts = {},
    ref = $bindable(null),
    value = $bindable(),
    children,
    ...props
  }: NativeSelectProps = $props()

  // A list box shows its options in place and has no button.
  const listbox = $derived(props.multiple || Number(props.size) > 1)
</script>

<InputControl {...parts.control}>
  {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
  <Field.Select {...props} bind:ref bind:value>
    {#if !listbox}<button type="button"><selectedcontent></selectedcontent></button>{/if}
    {@render children?.()}
  </Field.Select>
  {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
  {@render endSlot?.()}
</InputControl>
