# Menu / object

Use the assembled component.

```tsx
import { useState } from 'react'
import { Menu } from '{{ui}}/menu'

/** Text alone is a plain-text trigger: it carries no button look of its own. */
export default function MenuObject() {
  const [columns, setColumns] = useState({ name: true, size: true, modified: false })
  return (
    <Menu
      trigger="Columns"
      items={Object.entries(columns).map(([value, checked]) => ({ value, label: value, checked }))}
      onCheckedChange={(value, checked) => setColumns((all) => ({ ...all, [value]: checked }))}
      parts={{
        root: { closeOnSelect: false, positioning: { placement: 'bottom-start' } },
        content: { className: 'column-menu' },
      }}
    />
  )
}
```
