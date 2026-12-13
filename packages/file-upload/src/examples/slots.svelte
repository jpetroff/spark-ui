<script lang="ts">
  import { FileUpload } from '@spark/file-upload/svelte.ts'
</script>

<FileUpload>
  {#snippet label()}Attachments{/snippet}
  {#snippet dropzoneText()}<span aria-hidden="true">☁</span> Drop PDFs here <small>(max 10 MB)</small>{/snippet}
  {#snippet triggerLabel()}<strong>Select files</strong>{/snippet}
  {#snippet deleteIcon()}🗑{/snippet}
</FileUpload>
