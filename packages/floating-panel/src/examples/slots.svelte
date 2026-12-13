<script lang="ts">
  import { FloatingPanel } from '@spark/floating-panel/svelte.ts'
</script>

<FloatingPanel>
  {#snippet trigger()}<span aria-hidden="true">🗒</span> Notes{/snippet}
  {#snippet title()}Notes <small>· autosaved</small>{/snippet}
  <ul>
    <li>Call the venue on Friday</li>
    <li>Send the agenda</li>
  </ul>
</FloatingPanel>
