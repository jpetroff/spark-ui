<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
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
