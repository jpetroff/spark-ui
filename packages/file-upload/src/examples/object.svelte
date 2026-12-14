<script lang="ts">
  import { FileUpload } from '@spark/file-upload/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Résumé{/snippet}

<Field {label}>
  <FileUpload
    deleteLabel="Remove résumé"
    parts={{
      root: {
        accept: 'application/pdf',
        maxFiles: 1,
        maxFileSize: 5_000_000,
        onFileAccept: ({ files }) => console.log(files),
      },
      hiddenInput: { name: 'resume' },
    }}
  />
</Field>
