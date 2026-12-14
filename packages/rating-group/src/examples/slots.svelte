<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}Rate <em>Spark UI</em>{/snippet}
  <RatingGroup parts={{ root: { defaultValue: 4 } }}>
    {#snippet icon()}✦{/snippet}
  </RatingGroup>
</Field>
