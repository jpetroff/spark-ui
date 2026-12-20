# QrCode / parts

Customize individual parts.

```tsx
import { QrCode } from '{{ui}}/qr-code'

export default function QrCodeParts() {
  return (
    <QrCode.Root value="https://example.com/menu" encoding={{ ecc: 'H' }}>
      <figure style={{ margin: 0, textAlign: 'center' }}>
        <QrCode.Frame role="img" aria-label="QR code for the menu">
          <QrCode.Pattern />
        </QrCode.Frame>
        <figcaption>Scan for today’s menu</figcaption>
      </figure>
      <QrCode.DownloadTrigger fileName="menu.png" mimeType="image/png">
        Download PNG
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  )
}
```
