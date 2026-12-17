import { IconBell } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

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
