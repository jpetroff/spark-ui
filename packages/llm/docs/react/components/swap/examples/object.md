# Swap / object

Use the assembled component.

```tsx
import { Swap } from '{{ui}}/swap'

export default function SwapObject() {
  return (
    <Swap
      on="Online"
      off="Offline"
      parts={{
        root: { swap: navigator.onLine, title: 'Connection status' },
        onIndicator: { className: 'status-online' },
        offIndicator: { className: 'status-offline' },
      }}
    />
  )
}
```
