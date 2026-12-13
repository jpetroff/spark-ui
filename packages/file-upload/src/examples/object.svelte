<script lang="ts">
  import { FileUpload } from '@spark/file-upload/svelte.ts'
</script>

{#snippet label()}Résumé{/snippet}

<FileUpload
  {label}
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
