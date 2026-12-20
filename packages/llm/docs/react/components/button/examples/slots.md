# Button / slots

Supply custom content.

```tsx
import { IconArrowRight, IconDownload, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'

export default function ButtonSlots() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button icon={<IconPlus />}>Add item</Button>
      <Button endIcon={<IconArrowRight />}>
        Continue to <strong>checkout</strong>
      </Button>
      <Button icon={<IconDownload />} shortcut="⌘E" parts={{ button: { variant: 'outline' } }}>
        Export
      </Button>
      <Button icon={<IconTrash />} parts={{ button: { 'aria-label': 'Delete' } }} />
    </div>
  )
}
```
