<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { ColorPickerProps } from '../svelte.ts'
  import { ColorPicker as ComponentParts } from './ark/index.ts'

  let { label, swatches, showAlpha = true, parts = {} }: ColorPickerProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.ChannelInput {...parts.channelInput} channel="hex" />
    {#if showAlpha}<ComponentParts.ChannelInput {...parts.channelInput} channel="alpha" />{/if}
    <ComponentParts.Trigger {...parts.trigger}>
      <ComponentParts.TransparencyGrid />
      <ComponentParts.ValueSwatch />
    </ComponentParts.Trigger>
  </ComponentParts.Control>
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <ComponentParts.Area {...parts.area}><ComponentParts.AreaBackground /><ComponentParts.AreaThumb /></ComponentParts.Area>
      <ComponentParts.ChannelSlider {...parts.channelSlider} channel="hue"><ComponentParts.ChannelSliderTrack /><ComponentParts.ChannelSliderThumb /></ComponentParts.ChannelSlider>
      {#if showAlpha}
        <ComponentParts.ChannelSlider {...parts.channelSlider} channel="alpha"><ComponentParts.TransparencyGrid /><ComponentParts.ChannelSliderTrack /><ComponentParts.ChannelSliderThumb /></ComponentParts.ChannelSlider>
      {/if}
      {#if swatches && swatches.length > 0}
        <ComponentParts.SwatchGroup {...parts.swatchGroup}>
          {#each swatches as color (color)}
            <ComponentParts.SwatchTrigger {...parts.swatchTrigger} value={color}><ComponentParts.Swatch value={color} /></ComponentParts.SwatchTrigger>
          {/each}
        </ComponentParts.SwatchGroup>
      {/if}
    </ComponentParts.Content>
  </ComponentParts.Positioner>
  <ComponentParts.HiddenInput />
</ComponentParts.Root>
