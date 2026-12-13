<script lang="ts">
  import { AngleSlider } from '@spark/angle-slider/svelte.ts'
</script>

<AngleSlider.Root defaultValue={45} step={15}>
  <header style="display: flex; justify-content: space-between; gap: 1rem">
    <AngleSlider.Label>Wind direction</AngleSlider.Label>
    <AngleSlider.ValueText />
  </header>
  <AngleSlider.Control>
    <AngleSlider.MarkerGroup>
      {#each [0, 90, 180, 270] as value (value)}
        <AngleSlider.Marker {value} />
      {/each}
    </AngleSlider.MarkerGroup>
    <AngleSlider.Thumb />
  </AngleSlider.Control>
  <AngleSlider.HiddenInput name="wind" />
</AngleSlider.Root>
