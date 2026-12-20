# ListItem / object

Use the assembled component.

```tsx
import { ListItem } from '{{ui}}/list-item'

export default function ListItemObject() {
  return (
    <ListItem
      label="Show hidden files"
      description="Includes dotfiles"
      shortcut="⇧⌘."
      checkbox
      checked
      parts={{ root: { className: 'menu-row' }, description: { className: 'muted' } }}
    />
  )
}
```
