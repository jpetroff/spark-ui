# QrCode / object

Use the assembled component.

```tsx
import { QrCode } from '{{ui}}/qr-code'

export default function QrCodeObject() {
  return (
    <QrCode
      label="Wi-Fi network QR code"
      fileName="guest-wifi.png"
      downloadLabel="Download"
      parts={{
        root: { value: 'WIFI:T:WPA;S:Guest;P:welcome42;;', pixelSize: 6 },
        frame: { className: 'wifi-qr' },
      }}
    />
  )
}
```
