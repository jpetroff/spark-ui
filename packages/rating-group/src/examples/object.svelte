<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
</script>

{#snippet label()}Difficulty{/snippet}

<RatingGroup
  {label}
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
