<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { SignaturePadProps } from '../svelte.ts'
  import { SignaturePad as ComponentParts } from './ark/index.ts'

  let props: SignaturePadProps = $props()
</script>

<ComponentParts.Root {...props} />
