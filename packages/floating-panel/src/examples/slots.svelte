<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { FloatingPanel } from '@spark/floating-panel/svelte.ts'
</script>

<!-- The trigger is any element the snippet renders; it keeps its own look and opens the panel. -->
<FloatingPanel>
  {#snippet trigger(props)}
    <Button variant="secondary" {...props()}>
      {#snippet icon()}🗒{/snippet}
      Notes
    </Button>
  {/snippet}
  {#snippet title()}Notes <small>· autosaved</small>{/snippet}
  {#snippet closeLabel()}Done{/snippet}
  <ul>
    <li>Call the venue on Friday</li>
    <li>Send the agenda</li>
  </ul>
</FloatingPanel>
