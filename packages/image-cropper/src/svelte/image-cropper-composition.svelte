<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ImageCropperProps } from '../svelte.ts'
  import { ImageCropper as ComponentParts } from './ark/index.ts'

  let props: ImageCropperProps = $props()
</script>

<ComponentParts.Root {...props} />
