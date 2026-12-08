<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { MarqueeProps } from '../svelte.ts'
  import { Marquee as ComponentParts } from './ark/index.ts'

  let props: MarqueeProps = $props()
</script>

<ComponentParts.Root {...props} />
