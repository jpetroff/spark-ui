<script lang="ts">
  import { AngleSlider } from '@spark/angle-slider/svelte.ts'
</script>

{#snippet rotation()}Rotation{/snippet}

<AngleSlider
  label={rotation}
  marks={[0, 90, 180, 270]}
  parts={{
    root: { defaultValue: 90, step: 15, onValueChangeEnd: ({ value }) => console.log(value) },
    valueText: { class: 'rotation-value' },
  }}
/>
