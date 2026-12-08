<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { AngleSliderProps } from '../svelte.ts'
  import { AngleSlider as ComponentParts } from './ark/index.ts'

  let { label, marks = [0, 45, 90, 135, 180, 225, 270, 315], parts = {} }: AngleSliderProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.MarkerGroup {...parts.markerGroup}>
      {#each marks as value (value)}<ComponentParts.Marker {...parts.marker} {value} />{/each}
    </ComponentParts.MarkerGroup>
    <ComponentParts.Thumb {...parts.thumb} />
  </ComponentParts.Control>
  <ComponentParts.ValueText {...parts.valueText} />
  <ComponentParts.HiddenInput />
</ComponentParts.Root>
