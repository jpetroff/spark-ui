# DownloadTrigger / basic

Minimal usage.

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
