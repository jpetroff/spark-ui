<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { EditableProps } from '../svelte.ts'
  import { Editable as ComponentParts } from './ark/index.ts'

  let props: EditableProps = $props()
</script>

<ComponentParts.Root {...props} />
