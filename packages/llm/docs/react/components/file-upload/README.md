# FileUpload

Accept files by dropping or browsing. Keep the native input and name each file removal action.

```tsx
import { FileUpload } from '{{ui}}/file-upload'
import { Field } from '{{ui}}/field'

;<Field label="Attachment">
  <FileUpload trigger="Browse" />
</Field>
```

Includes a dropzone, file picker, hidden input and file list.

Registry item: `file-upload-react`. See `guide installation` if missing.
