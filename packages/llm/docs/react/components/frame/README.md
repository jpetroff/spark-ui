# Frame

Render children in a separate iframe document. Give the frame a title and provide styles within that document.

```tsx
import { Frame } from '{{ui}}/frame'

export default function Example() {
  return (
    <Frame title="Print preview">
      <p>Invoice</p>
    </Frame>
  )
}
```

title labels the iframe. head supplies additional head content. onMount and onUnmount follow the frame lifecycle.

Registry item: `frame-react`. See `guide installation` if missing.
