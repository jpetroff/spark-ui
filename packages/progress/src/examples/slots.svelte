<script lang="ts">
  import { Progress } from '@spark/progress/svelte.ts'
</script>

<Progress parts={{ root: { defaultValue: 40 } }}>
  {#snippet label()}<span aria-hidden="true">☁</span> Syncing <em>Photos</em>{/snippet}
</Progress>
