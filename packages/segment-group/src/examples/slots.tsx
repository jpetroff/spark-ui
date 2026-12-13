import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'
import { SegmentGroup } from '@/components/ui/segment-group'

export default function SegmentGroupSlots() {
  return (
    <SegmentGroup
      label={
        <>
          Alignment <kbd>⌘⇧L</kbd>
        </>
      }
      items={[
        { value: 'left', label: 'Left', icon: <IconAlignLeft />, iconOnly: true },
        { value: 'center', label: 'Center', icon: <IconAlignCenter />, iconOnly: true },
        { value: 'right', label: 'Right', icon: <IconAlignRight />, iconOnly: true },
      ]}
      parts={{ root: { defaultValue: 'left' } }}
    />
  )
}
