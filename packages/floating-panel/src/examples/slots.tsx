import { IconNotes } from '@tabler/icons-react'
import { FloatingPanel } from '@/components/ui/floating-panel'

export default function FloatingPanelSlots() {
  return (
    <FloatingPanel
      trigger={
        <>
          <IconNotes aria-hidden="true" size="1em" /> Notes
        </>
      }
      title={
        <>
          Notes <small>· autosaved</small>
        </>
      }
    >
      <ul>
        <li>Call the venue on Friday</li>
        <li>Send the agenda</li>
      </ul>
    </FloatingPanel>
  )
}
