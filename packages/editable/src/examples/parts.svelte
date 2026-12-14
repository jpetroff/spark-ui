<script lang="ts">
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
              <Editable.SubmitTrigger aria-label="Save">✓</Editable.SubmitTrigger>
              <Editable.CancelTrigger aria-label="Cancel">✕</Editable.CancelTrigger>
            {:else}
              <Editable.EditTrigger aria-label="Rename">✎</Editable.EditTrigger>
            {/if}
          {/snippet}
        </Editable.Context>
      </Editable.Control>
    </div>
    <small>Double-click the title to rename it.</small>
  </Editable.Root>
</Field.Root>
