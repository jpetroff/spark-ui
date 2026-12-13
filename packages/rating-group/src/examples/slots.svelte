<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
</script>

<RatingGroup parts={{ root: { defaultValue: 4 } }}>
  {#snippet label()}Rate <em>Spark UI</em>{/snippet}
  {#snippet icon()}✦{/snippet}
</RatingGroup>
