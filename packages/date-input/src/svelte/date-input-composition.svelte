<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { DateInputProps } from '../svelte.ts'
  import { DateInput as ComponentParts } from './ark/index.ts'

  let props: DateInputProps = $props()
</script>

<ComponentParts.Root {...props} />
