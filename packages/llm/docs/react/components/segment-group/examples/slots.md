# SegmentGroup / slots

Supply custom content.

```tsx
import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'
import { SegmentGroup } from '{{ui}}/segment-group'
import { Fieldset } from '{{ui}}/fieldset'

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
```
