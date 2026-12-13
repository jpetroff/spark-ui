<script lang="ts">
  import { QrCode } from '@spark/qr-code/svelte.ts'
</script>

<QrCode
  label="Wi-Fi network QR code"
  fileName="guest-wifi.png"
  parts={{
    root: { value: 'WIFI:T:WPA;S:Guest;P:welcome42;;', pixelSize: 6 },
    frame: { class: 'wifi-qr' },
  }}
/>
