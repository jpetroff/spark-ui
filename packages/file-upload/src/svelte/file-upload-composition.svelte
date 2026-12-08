<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { FileUploadProps } from '../svelte.ts'
  import { FileUpload as ComponentParts } from './ark/index.ts'

  let props: FileUploadProps = $props()
</script>

<ComponentParts.Root {...props} />
