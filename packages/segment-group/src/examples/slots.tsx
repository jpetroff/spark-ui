import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'
import { SegmentGroup } from '@/components/ui/segment-group'
import { Fieldset } from '@/components/ui/fieldset'

export default function SegmentGroupSlots() {
  return (
    <Fieldset
      legend={
        <>
          Alignment <kbd>⌘⇧L</kbd>
        </>
      }
    >
      <SegmentGroup
        items={[
          { value: 'left', label: 'Left', icon: <IconAlignLeft />, iconOnly: true },
          { value: 'center', label: 'Center', icon: <IconAlignCenter />, iconOnly: true },
          { value: 'right', label: 'Right', icon: <IconAlignRight />, iconOnly: true },
        ]}
        parts={{ root: { defaultValue: 'left' } }}
      />
    </Fieldset>
  )
}
