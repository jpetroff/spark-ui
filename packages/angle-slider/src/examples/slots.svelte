<script lang="ts">
  import { AngleSlider } from '@spark/angle-slider/svelte.ts'
</script>

<AngleSlider>
  {#snippet label()}
    <span aria-hidden="true">🌬</span> Wind <small>(degrees from north)</small>
  {/snippet}
</AngleSlider>
