# FloatingPanel / slots

Supply custom content.

```tsx
import { IconNotes } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { FloatingPanel } from '{{ui}}/floating-panel'

/** The trigger is any element you pass; it keeps its own look and opens the panel. */
export default function FloatingPanelSlots() {
  return (
    <FloatingPanel
      trigger={
        <Button variant="secondary" icon={<IconNotes />}>
          Notes
        </Button>
      }
      title={
        <>
          Notes <small>· autosaved</small>
        </>
      }
      closeLabel="Done"
    >
      <ul>
        <li>Call the venue on Friday</li>
        <li>Send the agenda</li>
      </ul>
    </FloatingPanel>
  )
}
```
