<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ClipboardProps } from '../svelte.ts'
  import { Clipboard as ComponentParts } from './ark/index.ts'

  let props: ClipboardProps = $props()
</script>

<ComponentParts.Root {...props} />
