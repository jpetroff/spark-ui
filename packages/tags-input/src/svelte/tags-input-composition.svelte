<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { TagsInputProps } from '../svelte.ts'
  import { TagsInput as ComponentParts } from './ark/index.ts'

  let props: TagsInputProps = $props()
</script>

<ComponentParts.Root {...props} />
