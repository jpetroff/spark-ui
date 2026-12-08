<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { SplitterProps } from '../svelte.ts'
  import { Splitter as ComponentParts } from './ark/index.ts'

  let props: SplitterProps = $props()
</script>

<ComponentParts.Root {...props} />
