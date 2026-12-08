<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { FieldsetProps } from '../svelte.ts'
  import { Fieldset as ComponentParts } from './ark/index.ts'

  let props: FieldsetProps = $props()
</script>

<ComponentParts.Root {...props} />
