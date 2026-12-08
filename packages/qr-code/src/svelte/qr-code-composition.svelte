<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { QrCodeProps } from '../svelte.ts'
  import { QrCode as ComponentParts } from './ark/index.ts'

  let props: QrCodeProps = $props()
</script>

<ComponentParts.Root {...props} />
