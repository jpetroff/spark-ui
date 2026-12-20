# DownloadTrigger

Download generated content when activated. Choose a file extension that matches the MIME type.

```tsx
import { DownloadTrigger } from '{{ui}}/download-trigger'

export default function Example() {
  return (
    <DownloadTrigger fileName="notes.txt" mimeType="text/plain" data="Meeting notes">
      Save notes
    </DownloadTrigger>
  )
}
```

fileName, mimeType and data are required. data can be a string, Blob, File or a function that supplies it.

Registry item: `download-trigger-react`. See `guide installation` if missing.
