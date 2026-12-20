# Dialog / slots

Supply custom content.

```tsx
import { IconBell } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Dialog } from '{{ui}}/dialog'

/** The trigger is any element you pass; it keeps its own look and gets the dialog behavior. */
export default function DialogSlots() {
  return (
    <Dialog
      trigger={
        <Button variant="secondary" icon={<IconBell />}>
          Notifications
        </Button>
      }
      title={
        <>
          Notifications <small>(2 new)</small>
        </>
      }
      description="Updates from your team."
      closeLabel={<strong>Mark all as read</strong>}
    >
      <ul>
        <li>Ada commented on “Release plan”</li>
        <li>Alan shared “Q3 roadmap”</li>
      </ul>
    </Dialog>
  )
}
```
