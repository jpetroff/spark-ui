<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ListboxProps } from '../svelte.ts'
  import { Listbox as ComponentParts } from './ark/index.ts'

  let props: ListboxProps = $props()
</script>

<ComponentParts.Root {...props} />
