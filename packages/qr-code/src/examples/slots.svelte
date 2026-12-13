<script lang="ts">
  import { QrCode } from '@spark/qr-code/svelte.ts'
</script>

<QrCode
  label="QR code for the repository"
  parts={{ root: { value: 'https://github.com/example/spark-ui', encoding: { ecc: 'H' } } }}
>
  {#snippet overlay()}<span aria-hidden="true">🐙</span>{/snippet}
  {#snippet downloadLabel()}<span aria-hidden="true">⇩</span> Save{/snippet}
</QrCode>
