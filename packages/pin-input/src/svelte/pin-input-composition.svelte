<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { PinInputProps } from '../svelte.ts'
  import { PinInput as ComponentParts } from './ark/index.ts'

  let props: PinInputProps = $props()
</script>

<ComponentParts.Root {...props} />
