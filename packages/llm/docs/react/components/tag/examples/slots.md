# Tag / slots

Supply custom content.

```tsx
import { useState } from 'react'
import { Tag } from '{{ui}}/tag'
import { Button } from '{{ui}}/button'

export default function TopicFilter() {
  const [active, setActive] = useState(true)
  return active ? (
    <Tag
      action={
        <Button variant="inline" aria-label="Remove Design" onClick={() => setActive(false)}>
          ×
        </Button>
      }
    >
      Design
    </Tag>
  ) : (
    <Button variant="outline" onClick={() => setActive(true)}>
      Add Design
    </Button>
  )
}
```
