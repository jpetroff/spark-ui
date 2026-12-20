# Collapsible / slots

Supply custom content.

```tsx
import { IconChevronDown } from '@tabler/icons-react'
import { Collapsible } from '{{ui}}/collapsible'

export default function CollapsibleSlots() {
  return (
    <Collapsible
      trigger={
        <>
          Advanced settings <small>(3)</small>
        </>
      }
      indicator={<IconChevronDown />}
    >
      <label>
        <input type="checkbox" /> Enable telemetry
      </label>
    </Collapsible>
  )
}
```
