<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Editable } from '@spark/editable/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>Document title</Field.Label>
  <Editable.Root defaultValue="Quarterly report" activationMode="dblclick">
    <div style="display: flex; gap: 0.5rem; align-items: center">
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.Context>
          {#snippet render(editable)}
            {#if editable().editing}
              <Editable.SubmitTrigger aria-label="Save">
                {#snippet asChild(props)}
                  <Button variant="ghost" {...props()}>{#snippet icon()}✓{/snippet}</Button>
                {/snippet}
              </Editable.SubmitTrigger>
              <Editable.CancelTrigger aria-label="Cancel">
                {#snippet asChild(props)}
                  <Button variant="ghost" {...props()}>{#snippet icon()}✕{/snippet}</Button>
                {/snippet}
              </Editable.CancelTrigger>
            {:else}
              <Editable.EditTrigger aria-label="Rename">
                {#snippet asChild(props)}
                  <Button variant="ghost" {...props()}>{#snippet icon()}✎{/snippet}</Button>
                {/snippet}
              </Editable.EditTrigger>
            {/if}
          {/snippet}
        </Editable.Context>
      </Editable.Control>
    </div>
    <small>Double-click the title to rename it.</small>
  </Editable.Root>
</Field.Root>
