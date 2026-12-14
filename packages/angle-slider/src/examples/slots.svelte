<script lang="ts">
  import { AngleSlider } from '@spark/angle-slider/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}
    <span aria-hidden="true">🌬</span> Wind <small>(degrees from north)</small>
  {/snippet}
  <AngleSlider />
</Field>
