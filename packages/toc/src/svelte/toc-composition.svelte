<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { TocProps } from '../svelte.ts'
  import { Toc as ComponentParts } from './ark/index.ts'

  let props: TocProps = $props()
</script>

<ComponentParts.Root {...props} />
