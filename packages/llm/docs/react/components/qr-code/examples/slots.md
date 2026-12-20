# QrCode / slots

Supply custom content.

```tsx
import { IconBrandGithub, IconDownload } from '@tabler/icons-react'
import { QrCode } from '{{ui}}/qr-code'

export default function QrCodeSlots() {
  return (
    <QrCode
      label="QR code for the repository"
      overlay={<IconBrandGithub aria-hidden="true" />}
      downloadLabel={
        <>
          <IconDownload aria-hidden="true" size="1em" /> Save
        </>
      }
      parts={{ root: { value: 'https://github.com/example/spark-ui', encoding: { ecc: 'H' } } }}
    />
  )
}
```
