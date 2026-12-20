# ListItem / parts

Customize individual parts.

```tsx
import { IconFile } from '@tabler/icons-react'
import { ListItem } from '{{ui}}/list-item'

export default function ListItemParts() {
  return (
    <ListItem.Root>
      <ListItem.Leading>
        <span data-slot="icon" aria-hidden="true">
          <IconFile />
        </span>
      </ListItem.Leading>
      <ListItem.Content multiline>
        <ListItem.Label>
          report.pdf <mark>new</mark>
        </ListItem.Label>
        <ListItem.Description>2.4 MB · edited 5 minutes ago</ListItem.Description>
      </ListItem.Content>
      <ListItem.Trailing>
        <ListItem.Shortcut>⌘O</ListItem.Shortcut>
      </ListItem.Trailing>
    </ListItem.Root>
  )
}
```
