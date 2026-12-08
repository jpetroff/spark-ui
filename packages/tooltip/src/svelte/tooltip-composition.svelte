<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { TooltipProps } from '../svelte.ts'
  import { Tooltip as ComponentParts } from './ark/index.ts'

  let props: TooltipProps = $props()
</script>

<ComponentParts.Root {...props} />
