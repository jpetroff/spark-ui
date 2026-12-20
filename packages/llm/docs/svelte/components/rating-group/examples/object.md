# RatingGroup / object

Use the assembled component.

```svelte
<script lang="ts">
  import { RatingGroup } from '{{ui}}/rating-group'
  import { Field } from '{{ui}}/field'
</script>

{#snippet label()}Difficulty{/snippet}

<Field {label}>
  <RatingGroup
    parts={{
      root: {
        count: 3,
        allowHalf: true,
        defaultValue: 1.5,
        onValueChange: ({ value }) => console.log(value),
      },
      hiddenInput: { name: 'difficulty' },
    }}
  />
</Field>
```
