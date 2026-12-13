<script lang="ts">
  import { Collapsible } from '@spark/collapsible/svelte.ts'
</script>

<Collapsible>
  {#snippet trigger()}Advanced settings <small>(3)</small>{/snippet}
  {#snippet indicator()}⌄{/snippet}
  <label><input type="checkbox" /> Enable telemetry</label>
</Collapsible>
