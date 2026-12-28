<script lang="ts">
  import type { Snippet } from 'svelte'
  import Guidance from './Guidance.svelte'

  let { children }: { children?: Snippet } = $props()
</script>

<Guidance avoid {children} />
