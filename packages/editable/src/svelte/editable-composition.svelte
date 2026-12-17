<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { EditableProps } from '../svelte.ts'
  import { Editable as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { editLabel = 'Edit', submitLabel = 'Save', cancelLabel = 'Cancel', parts = {} }: EditableProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Area {...parts.area}>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.Preview {...parts.preview} />
  </ComponentParts.Area>
  <ComponentParts.Context>
    {#snippet render(editable)}
      <ComponentParts.Control {...parts.control}>
        {#if editable().editing}
          <ComponentParts.SubmitTrigger aria-label={submitLabel} {...parts.submitTrigger}>
            {#snippet asChild(props)}<Button {...props()}>{submitLabel}</Button>{/snippet}
          </ComponentParts.SubmitTrigger>
          <ComponentParts.CancelTrigger aria-label={cancelLabel} {...parts.cancelTrigger}>
            {#snippet asChild(props)}<Button variant="outline" {...props()}>{cancelLabel}</Button>{/snippet}
          </ComponentParts.CancelTrigger>
        {:else}
          <ComponentParts.EditTrigger aria-label={editLabel} {...parts.editTrigger}>
            {#snippet asChild(props)}<Button variant="outline" {...props()}>{editLabel}</Button>{/snippet}
          </ComponentParts.EditTrigger>
        {/if}
      </ComponentParts.Control>
    {/snippet}
  </ComponentParts.Context>
</ComponentParts.Root>
