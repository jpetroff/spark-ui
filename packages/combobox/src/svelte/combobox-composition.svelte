<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ComboboxProps } from '../svelte.ts'
  import { Combobox as ComponentParts } from './ark/index.ts'

  let props: ComboboxProps = $props()
</script>

<ComponentParts.Root {...props} />
