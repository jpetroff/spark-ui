# Clipboard / object

Use the assembled component.

```tsx
import { Clipboard } from '{{ui}}/clipboard'

export default function ClipboardObject() {
  return (
    <Clipboard
      label="API key"
      copyLabel="Copy API key"
      copiedLabel="API key copied"
      parts={{
        root: {
          value: 'sk_live_51H8xQ2',
          timeout: 3000,
          onStatusChange: ({ copied }) => console.log(copied),
        },
        input: { className: 'secret-input' },
      }}
    />
  )
}
```
