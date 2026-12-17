<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { FileUpload } from '@spark/file-upload/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<!-- The trigger is any element the snippet renders; it keeps its own look and opens the file picker. -->
<Field>
  {#snippet label()}Attachments{/snippet}
  <FileUpload>
    {#snippet dropzoneText()}<span aria-hidden="true">☁</span> Drop PDFs here <small>(max 10 MB)</small>{/snippet}
    {#snippet trigger(props)}<Button variant="outline" {...props()}>Select files</Button>{/snippet}
    {#snippet deleteIcon()}🗑{/snippet}
  </FileUpload>
</Field>
