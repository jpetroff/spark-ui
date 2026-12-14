<script lang="ts">
  import { Editable } from '@spark/editable/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Display name{/snippet}

<Field {label}>
  <Editable
    editLabel="Rename"
    submitLabel="Apply"
    cancelLabel="Discard"
    parts={{
      root: {
        defaultValue: 'Ada',
        maxLength: 24,
        placeholder: 'Your name',
        onValueCommit: ({ value }) => console.log(value),
      },
      preview: { class: 'display-name' },
    }}
  />
</Field>
