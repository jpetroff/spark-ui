<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ToggleGroupProps } from '../svelte.ts'
  import { ToggleGroup as ComponentParts } from './ark/index.ts'

  let props: ToggleGroupProps = $props()
</script>

<ComponentParts.Root {...props} />
