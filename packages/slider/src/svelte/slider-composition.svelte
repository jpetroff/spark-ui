<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SliderProps } from '../svelte.ts'
  import { Slider as ComponentParts } from './ark/index.ts'

  let { label, thumbs = 1, marks, showValue = true, parts = {} }: SliderProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <div data-scope="slider" data-part="header">
    <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
    {#if showValue}<ComponentParts.ValueText {...parts.valueText} />{/if}
  </div>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Track {...parts.track}><ComponentParts.Range {...parts.range} /></ComponentParts.Track>
    {#each Array.from({ length: thumbs }, (_, index) => index) as index (index)}
      <ComponentParts.Thumb {...parts.thumb} {index}><ComponentParts.HiddenInput /></ComponentParts.Thumb>
    {/each}
  </ComponentParts.Control>
  {#if marks && marks.length > 0}
    <ComponentParts.MarkerGroup {...parts.markerGroup}>
      {#each marks as mark (mark.value)}
        <ComponentParts.Marker {...parts.marker} value={mark.value}>{mark.label ?? mark.value}</ComponentParts.Marker>
      {/each}
    </ComponentParts.MarkerGroup>
  {/if}
</ComponentParts.Root>
