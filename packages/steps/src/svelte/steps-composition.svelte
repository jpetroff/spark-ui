<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { StepsProps } from '../svelte.ts'
  import { Steps as ComponentParts } from './ark/index.ts'

  let props: StepsProps = $props()
</script>

<ComponentParts.Root {...props} />
