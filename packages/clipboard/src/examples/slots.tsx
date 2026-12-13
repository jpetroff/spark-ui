import { IconClipboardCheck, IconLink } from '@tabler/icons-react'
import { Clipboard } from '@/components/ui/clipboard'

export default function ClipboardSlots() {
  return (
    <Clipboard
      label={
        <>
          Share link <small>(anyone with the link can view)</small>
        </>
      }
      icon={<IconLink />}
      copiedIcon={<IconClipboardCheck />}
      parts={{ root: { value: 'https://example.com/s/3f9a' } }}
    />
  )
}
