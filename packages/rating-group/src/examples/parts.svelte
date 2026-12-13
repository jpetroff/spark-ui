<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
</script>

<RatingGroup.Root count={5} defaultValue={3} name="rating">
  <RatingGroup.Label>How was your stay?</RatingGroup.Label>
  <RatingGroup.Control>
    <RatingGroup.Context>
      {#snippet render(rating)}
        {#each rating().items as index (index)}
          <RatingGroup.Item {index}>
            <RatingGroup.ItemContext>
              {#snippet render(item)}{item().highlighted ? '♥' : '♡'}{/snippet}
            </RatingGroup.ItemContext>
          </RatingGroup.Item>
        {/each}
      {/snippet}
    </RatingGroup.Context>
  </RatingGroup.Control>
  <RatingGroup.HiddenInput />
</RatingGroup.Root>
