# Drawer / slots

Supply custom content.

```tsx
import { IconAdjustments, IconX } from '@tabler/icons-react'
import { Drawer } from '{{ui}}/drawer'

export default function DrawerSlots() {
  return (
    <Drawer
      trigger={
        <>
          <IconAdjustments aria-hidden="true" size="1em" /> Filters
        </>
      }
      title="Filters"
      description={
        <>
          Showing <strong>128</strong> products
        </>
      }
      closeIcon={<IconX />}
    >
      <label>
        <input type="checkbox" name="stock" /> In stock only
      </label>
    </Drawer>
  )
}
```
