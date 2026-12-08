<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { TourProps } from '../svelte.ts'
  import { Tour as ComponentParts } from './ark/index.ts'

  let props: TourProps = $props()
</script>

<ComponentParts.Root {...props} />
