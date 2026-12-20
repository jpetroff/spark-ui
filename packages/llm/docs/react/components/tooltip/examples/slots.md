# Tooltip / slots

Supply custom content.

```tsx
import { IconInfoCircle } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Tooltip } from '{{ui}}/tooltip'

/** The trigger is any element you pass as children; it keeps its own look. */
export default function TooltipSlots() {
  return (
    <Tooltip
      content={
        <>
          <strong>Beta</strong> — this feature may change.
        </>
      }
    >
      <Button variant="secondary" size="sm" icon={<IconInfoCircle />}>
        Beta
      </Button>
    </Tooltip>
  )
}
```
