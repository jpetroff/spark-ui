# Drawer / parts

Customize individual parts.

```tsx
import { IconX } from '@tabler/icons-react'
import { Drawer } from '{{ui}}/drawer'

export default function DrawerParts() {
  return (
    <Drawer.Root>
      <Drawer.Trigger>Filters</Drawer.Trigger>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Grabber>
            <Drawer.GrabberIndicator />
          </Drawer.Grabber>
          <header style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Drawer.Title>Filters</Drawer.Title>
            <Drawer.CloseTrigger aria-label="Close filters">
              <IconX />
            </Drawer.CloseTrigger>
          </header>
          <Drawer.Description>Narrow the product list.</Drawer.Description>
          <form>
            <label>
              <input type="checkbox" name="stock" /> In stock only
            </label>
          </form>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  )
}
```
