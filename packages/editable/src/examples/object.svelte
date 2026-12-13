<script lang="ts">
  import { Editable } from '@spark/editable/svelte.ts'
</script>

{#snippet label()}Display name{/snippet}

<Editable
  {label}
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
