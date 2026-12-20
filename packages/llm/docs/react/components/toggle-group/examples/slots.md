# ToggleGroup / slots

Supply custom content.

```tsx
import { IconAlignCenter, IconAlignLeft, IconAlignRight } from '@tabler/icons-react'
import { ToggleGroup } from '{{ui}}/toggle-group'

export default function ToggleGroupSlots() {
  return (
    <ToggleGroup
      label="Alignment"
      items={[
        { value: 'left', label: 'Left', icon: <IconAlignLeft /> },
        { value: 'center', label: 'Center', icon: <IconAlignCenter /> },
        { value: 'right', label: 'Right', icon: <IconAlignRight />, iconOnly: true },
      ]}
      parts={{ root: { defaultValue: ['left'] } }}
    />
  )
}
```
