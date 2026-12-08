<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { TimerProps } from '../svelte.ts'
  import { Timer as ComponentParts } from './ark/index.ts'

  let props: TimerProps = $props()
</script>

<ComponentParts.Root {...props} />
