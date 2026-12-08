<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { ColorPickerProps } from '../svelte.ts'
  import { ColorPicker as ComponentParts } from './ark/index.ts'

  let props: ColorPickerProps = $props()
</script>

<ComponentParts.Root {...props} />
