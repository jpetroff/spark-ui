import { IconBell, IconX } from '@tabler/icons-react'
import { Dialog } from '@/components/ui/dialog'

export default function DialogSlots() {
  return (
    <Dialog
      trigger={
        <>
          <IconBell aria-hidden="true" size="1em" /> Notifications
        </>
      }
      title={
        <>
          Notifications <small>(2 new)</small>
        </>
      }
      description="Updates from your team."
      closeLabel={<IconX aria-label="Close" />}
    >
      <ul>
        <li>Ada commented on “Release plan”</li>
        <li>Alan shared “Q3 roadmap”</li>
      </ul>
    </Dialog>
  )
}
