<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { ImageCropperProps } from '../svelte.ts'
  import { ImageCropper as ComponentParts } from './ark/index.ts'

  let { src, alt, showGrid = true, parts = {} }: ImageCropperProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Viewport {...parts.viewport}>
    <ComponentParts.Image {...parts.image} {src} {alt} />
    <ComponentParts.Selection {...parts.selection}>
      {#each ComponentParts.handles as position (position)}
        <ComponentParts.Handle {...parts.handle} {position}><span data-slot="handle"></span></ComponentParts.Handle>
      {/each}
      {#if showGrid}
        <ComponentParts.Grid axis="horizontal" />
        <ComponentParts.Grid axis="vertical" />
      {/if}
    </ComponentParts.Selection>
  </ComponentParts.Viewport>
</ComponentParts.Root>
