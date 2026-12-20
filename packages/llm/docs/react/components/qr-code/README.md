# QrCode

Encode a value as a QR code. Give the code a label and provide a text or link alternative.

```tsx
import { QrCode } from '{{ui}}/qr-code'

;<QrCode label="Docs" parts={{ root: { value: 'https://example.org/docs' } }} />
```

The frame labels the encoded pattern.

Registry item: `qr-code-react`. See `guide installation` if missing.
