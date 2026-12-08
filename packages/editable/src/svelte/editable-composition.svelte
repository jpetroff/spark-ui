<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { EditableProps } from '../svelte.ts'
  import { Editable as ComponentParts } from './ark/index.ts'

  let { label, editLabel = 'Edit', submitLabel = 'Save', cancelLabel = 'Cancel', parts = {} }: EditableProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Area {...parts.area}>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.Preview {...parts.preview} />
  </ComponentParts.Area>
  <ComponentParts.Context>
    {#snippet render(editable)}
      <ComponentParts.Control {...parts.control}>
        {#if editable().editing}
          <ComponentParts.SubmitTrigger aria-label={submitLabel} {...parts.submitTrigger}>{submitLabel}</ComponentParts.SubmitTrigger>
          <ComponentParts.CancelTrigger aria-label={cancelLabel} {...parts.cancelTrigger}>{cancelLabel}</ComponentParts.CancelTrigger>
        {:else}
          <ComponentParts.EditTrigger aria-label={editLabel} {...parts.editTrigger}>{editLabel}</ComponentParts.EditTrigger>
        {/if}
      </ComponentParts.Control>
    {/snippet}
  </ComponentParts.Context>
</ComponentParts.Root>
