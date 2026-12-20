# RatingGroup / slots

Supply custom content.

```svelte
<script lang="ts">
  import { RatingGroup } from '{{ui}}/rating-group'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}Rate <em>Spark UI</em>{/snippet}
  <RatingGroup parts={{ root: { defaultValue: 4 } }}>
    {#snippet icon()}✦{/snippet}
  </RatingGroup>
</Field>
```
