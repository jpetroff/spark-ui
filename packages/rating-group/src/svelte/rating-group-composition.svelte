<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { RatingGroupProps } from '../svelte.ts'
  import { RatingGroup as ComponentParts } from './ark/index.ts'

  let props: RatingGroupProps = $props()
</script>

<ComponentParts.Root {...props} />
