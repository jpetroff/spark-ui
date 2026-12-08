<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { PaginationProps } from '../svelte.ts'
  import { Pagination as ComponentParts } from './ark/index.ts'

  let props: PaginationProps = $props()
</script>

<ComponentParts.Root {...props} />
