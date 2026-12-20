# Swap / slots

Supply custom content.

```tsx
import { IconCheck, IconLoader2 } from '@tabler/icons-react'
import { Swap } from '{{ui}}/swap'

export default function SwapSlots() {
  return (
    <Swap
      on={
        <>
          <IconCheck aria-hidden="true" size="1em" /> Saved
        </>
      }
      off={
        <>
          <IconLoader2 aria-hidden="true" size="1em" /> Saving…
        </>
      }
      parts={{ root: { swap: true } }}
    />
  )
}
```
