<script lang="ts">
  import { Dialog } from '@spark/dialog/svelte.ts'
</script>

<Dialog>
  {#snippet trigger()}<span aria-hidden="true">🔔</span> Notifications{/snippet}
  {#snippet title()}Notifications <small>(2 new)</small>{/snippet}
  {#snippet description()}Updates from your team.{/snippet}
  {#snippet closeLabel()}<span aria-label="Close">✕</span>{/snippet}
  <ul>
    <li>Ada commented on “Release plan”</li>
    <li>Alan shared “Q3 roadmap”</li>
  </ul>
</Dialog>
