<script lang="ts">
  import { RatingGroup } from '@spark/rating-group/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>How was your stay?</Field.Label>
  <RatingGroup.Root count={5} defaultValue={3} name="rating">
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
</Field.Root>
