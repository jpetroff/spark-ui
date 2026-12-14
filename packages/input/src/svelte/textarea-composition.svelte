<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { TextareaProps } from '../svelte.ts'
  import { Field } from '@spark/field/svelte/ark/index.ts'
  import InputControl from './input-control.svelte'

  let {
    startIcon,
    endIcon,
    endSlot,
    parts = {},
    ref = $bindable(null),
    value = $bindable(),
    ...props
  }: TextareaProps = $props()
</script>

<InputControl {...parts.control}>
  {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
  <Field.Textarea {...props} bind:ref bind:value />
  {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
  {@render endSlot?.()}
</InputControl>
