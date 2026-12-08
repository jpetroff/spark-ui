<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ProgressProps } from '../svelte.ts'
  import { Progress as ComponentParts } from './ark/index.ts'

  let props: ProgressProps = $props()
</script>

<ComponentParts.Root {...props} />
