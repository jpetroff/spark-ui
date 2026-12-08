<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { CollapsibleProps } from '../svelte.ts'
  import { Collapsible as ComponentParts } from './ark/index.ts'

  let props: CollapsibleProps = $props()
</script>

<ComponentParts.Root {...props} />
