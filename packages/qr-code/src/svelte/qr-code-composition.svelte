<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { QrCodeProps } from '../svelte.ts'
  import { QrCode as ComponentParts } from './ark/index.ts'

  let { label, overlay, downloadLabel, fileName = 'qr-code.png', parts = {} }: QrCodeProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Frame role="img" aria-label={label} {...parts.frame}><ComponentParts.Pattern {...parts.pattern} /></ComponentParts.Frame>
  {#if overlay}<ComponentParts.Overlay {...parts.overlay}>{@render overlay()}</ComponentParts.Overlay>{/if}
  {#if downloadLabel}<ComponentParts.DownloadTrigger {...parts.downloadTrigger} {fileName} mimeType="image/png">{@render downloadLabel()}</ComponentParts.DownloadTrigger>{/if}
</ComponentParts.Root>
