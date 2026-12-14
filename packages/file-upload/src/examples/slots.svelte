<script lang="ts">
  import { FileUpload } from '@spark/file-upload/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}Attachments{/snippet}
  <FileUpload>
    {#snippet dropzoneText()}<span aria-hidden="true">☁</span> Drop PDFs here <small>(max 10 MB)</small>{/snippet}
    {#snippet triggerLabel()}<strong>Select files</strong>{/snippet}
    {#snippet deleteIcon()}🗑{/snippet}
  </FileUpload>
</Field>
