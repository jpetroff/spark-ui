# Listbox / slots

Supply custom content.

```tsx
import {
  IconCircleCheckFilled,
  IconLayoutGrid,
  IconLayoutList,
  IconTable,
} from '@tabler/icons-react'
import { Listbox } from '{{ui}}/listbox'
import { Field } from '{{ui}}/field'

export default function ListboxSlots() {
  return (
    <Field
      label={
        <>
          View <small>(applies to all folders)</small>
        </>
      }
    >
      <Listbox
        items={[
          { value: 'list', label: 'List', icon: <IconLayoutList />, description: 'Compact rows' },
          { value: 'grid', label: 'Grid', icon: <IconLayoutGrid />, description: 'Thumbnails' },
          { value: 'table', label: 'Table', icon: <IconTable />, shortcut: '⌘3' },
        ]}
        itemIndicator={<IconCircleCheckFilled />}
      />
    </Field>
  )
}
```
