<script lang="ts">
  import { AngleSlider } from '@spark/angle-slider/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet rotation()}Rotation{/snippet}

<Field label={rotation}>
  <AngleSlider
    marks={[0, 90, 180, 270]}
    parts={{
      root: { defaultValue: 90, step: 15, onValueChangeEnd: ({ value }) => console.log(value) },
      valueText: { class: 'rotation-value' },
    }}
  />
</Field>
